import { FormEvent, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Logo from "./Logo";

const navItems = [
  { label: "首页", to: "/" },
  { label: "家教需求", to: "/community?tab=needs" },
  { label: "学生/教师", to: "/independent-teachers" },
  { label: "价格参考", to: "/price-reference" },
  { label: "经验库", to: "/experience-library" },
  { label: "互助社区", to: "/community?tab=community" }
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const [keyword, setKeyword] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearch = (event: FormEvent) => {
    event.preventDefault();
    const query = keyword.trim();
    if (query) {
      navigate(`/search?q=${encodeURIComponent(query)}`);
      setMenuOpen(false);
    }
  };

  const isActiveLink = (to: string) => {
    const [path, search = ""] = to.split("?");
    return location.pathname === path && (!search || location.search === `?${search}`);
  };

  const renderAuthLinks = () => (
    <>
      {user ? (
        <>
          <Link className="rounded-full px-3 py-2 text-umber hover:bg-cream" to="/profile" onClick={() => setMenuOpen(false)}>
            我的主页
          </Link>
          <button
            className="rounded-full px-3 py-2 text-coffee hover:bg-cream"
            onClick={() => {
              logout();
              setMenuOpen(false);
            }}
            type="button"
          >
            退出登录
          </button>
        </>
      ) : (
        <>
          <Link className="rounded-full px-3 py-2 text-umber hover:bg-cream" to="/login" onClick={() => setMenuOpen(false)}>
            登录
          </Link>
          <Link className="rounded-full bg-sage px-4 py-2 text-umber hover:bg-sage/80" to="/register" onClick={() => setMenuOpen(false)}>
            注册
          </Link>
        </>
      )}
      <Link className="rounded-full bg-umber px-4 py-2 text-paper hover:bg-coffee" to="/create-post" onClick={() => setMenuOpen(false)}>
        发布需求
      </Link>
    </>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-coffee/10 bg-paper/90 backdrop-blur-xl">
      <div className="container-page flex min-h-[68px] items-center gap-3 py-2">
        <Link to="/" className="shrink-0" onClick={() => setMenuOpen(false)}>
          <Logo />
        </Link>

        <nav className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 whitespace-nowrap text-sm text-coffee lg:flex">
          {navItems.map((item) => {
            const isActive = isActiveLink(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`rounded-full px-2.5 py-2 transition hover:bg-cream xl:px-3 ${isActive ? "bg-cream text-umber" : ""}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto hidden shrink-0 items-center gap-2 lg:flex">
          <form onSubmit={handleSearch} className="w-44 xl:w-56">
            <input
              value={keyword}
              onChange={(event) => setKeyword(event.target.value)}
              className="field py-2.5"
              placeholder="搜需求、价格、经验"
            />
          </form>

          <div className="flex items-center gap-1.5 whitespace-nowrap text-sm">{renderAuthLinks()}</div>
        </div>

        <button
          className="ml-auto rounded-full border border-coffee/20 bg-white/70 px-4 py-2 text-sm font-medium text-umber lg:hidden"
          onClick={() => setMenuOpen((current) => !current)}
          type="button"
        >
          菜单
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-coffee/10 bg-paper/95 lg:hidden">
          <div className="container-page grid gap-4 py-4">
            <form onSubmit={handleSearch}>
              <input
                value={keyword}
                onChange={(event) => setKeyword(event.target.value)}
                className="field py-2.5"
                placeholder="搜需求、学生/教师、价格、经验"
              />
            </form>
            <nav className="grid gap-2 text-sm text-coffee">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-lg px-3 py-2 ${isActiveLink(item.to) ? "bg-cream text-umber" : "bg-white/55"}`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="flex flex-wrap items-center gap-2 text-sm">{renderAuthLinks()}</div>
          </div>
        </div>
      )}
    </header>
  );
}
