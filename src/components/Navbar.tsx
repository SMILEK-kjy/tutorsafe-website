import { FormEvent, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Logo from "./Logo";

const navItems = [
  { label: "首页", to: "/" },
  { label: "互助社区", to: "/community" },
  { label: "价格参考", to: "/price-reference" },
  { label: "家教经验库", to: "/experience-library" },
  { label: "发布求助", to: "/create-post" },
  { label: "站内沟通", to: "/messages" },
  { label: "独立教师", to: "/independent-teachers" },
  { label: "合作", to: "/partnership" },
  { label: "关于我们", to: "/about" }
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const [keyword, setKeyword] = useState("");
  const navigate = useNavigate();

  const handleSearch = (event: FormEvent) => {
    event.preventDefault();
    const query = keyword.trim();
    if (query) navigate(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-coffee/10 bg-paper/90 backdrop-blur-xl">
      <div className="container-page flex min-h-[76px] flex-wrap items-center gap-4 py-3">
        <Link to="/" className="mr-2">
          <Logo />
        </Link>

        <nav className="flex flex-1 flex-wrap items-center justify-center gap-1 text-sm text-coffee">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-full px-3 py-2 transition hover:bg-cream ${isActive ? "bg-cream text-umber" : ""}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex w-full flex-col gap-3 lg:w-auto lg:flex-row lg:items-center">
          <form onSubmit={handleSearch} className="w-full lg:w-72">
            <input
              value={keyword}
              onChange={(event) => setKeyword(event.target.value)}
              className="field py-2.5"
              placeholder="搜索城市、学校、价格、试课、经验……"
            />
          </form>

          <div className="flex items-center gap-2 text-sm">
            {user ? (
              <>
                <Link className="rounded-full px-3 py-2 text-umber hover:bg-cream" to="/profile">
                  我的主页
                </Link>
                <button className="rounded-full px-3 py-2 text-coffee hover:bg-cream" onClick={logout} type="button">
                  退出登录
                </button>
              </>
            ) : (
              <>
                <Link className="rounded-full px-3 py-2 text-umber hover:bg-cream" to="/login">
                  登录
                </Link>
                <Link className="rounded-full bg-sage px-4 py-2 text-umber hover:bg-sage/80" to="/register">
                  注册
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
