import { Route, Routes } from "react-router-dom";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import About from "./pages/About";
import Community from "./pages/Community";
import CreatePost from "./pages/CreatePost";
import ExperienceDetail from "./pages/ExperienceDetail";
import ExperienceLibrary from "./pages/ExperienceLibrary";
import Home from "./pages/Home";
import IndependentTeachers from "./pages/IndependentTeachers";
import Login from "./pages/Login";
import Messages from "./pages/Messages";
import Partnership from "./pages/Partnership";
import PostDetail from "./pages/PostDetail";
import PriceReference from "./pages/PriceReference";
import Profile from "./pages/Profile";
import Register from "./pages/Register";
import SearchResults from "./pages/SearchResults";
import TeachingPacks from "./pages/TeachingPacks";

export default function App() {
  return (
    <div className="min-h-screen text-umber">
      <Navbar />
      <main className="pt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/community" element={<Community />} />
          <Route path="/community/:postId" element={<PostDetail />} />
          <Route path="/create-post" element={<CreatePost />} />
          <Route path="/price-reference" element={<PriceReference />} />
          <Route path="/experience-library" element={<ExperienceLibrary />} />
          <Route path="/experience-library/:id" element={<ExperienceDetail />} />
          <Route path="/experience/:id" element={<ExperienceDetail />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/independent-teachers" element={<IndependentTeachers />} />
          <Route path="/teaching-packs" element={<TeachingPacks />} />
          <Route path="/partnership" element={<Partnership />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/search" element={<SearchResults />} />
          <Route
            path="*"
            element={
              <section className="container-page section-gap">
                <div className="soft-card p-10 text-center">
                  <p className="eyebrow">404</p>
                  <h1 className="title-section mt-3">暂时没有找到这个页面</h1>
                </div>
              </section>
            }
          />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
