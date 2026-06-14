import { useState } from "react";
import Nav from "./components/Nav.jsx";
import Home from "./components/Home.jsx";
import About from "./components/About.jsx";
import Admin from "./components/Admin.jsx";
import { usePosts } from "./usePosts.js";
import styles from "./App.module.css";

export default function App() {
  const [page, setPage] = useState("home");
  const { posts, addPost, updatePost, deletePost } = usePosts();

  return (
    <div className={styles.blog}>
      <Nav page={page} setPage={setPage} />
      {page === "home" && <Home posts={posts} />}
      {page === "about" && <About />}
      {page === "admin" && (
        <Admin
          posts={posts}
          addPost={addPost}
          updatePost={updatePost}
          deletePost={deletePost}
        />
      )}
      <footer className={styles.footer}>
        © 2026 E A · made with intention
      </footer>
    </div>
  );
}
