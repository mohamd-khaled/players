import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import Hero from "./Components/Hero";
import Search from "./Components/Search";
import GameImage from "./Components/GameImage";
import { useEffect, useState } from "react";
import Posts from "./Components/Posts";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState(null);

  const getPost = async () => {
    try {
      const res = await fetch("/api/posts");
      if (!res.ok) throw new Error(`Server responded ${res.status}`);
      const body = await res.json();
      if (body?.posts) setPosts(body.posts);
      else setError("No posts returned from server");
    } catch (err) {
      console.error("Failed to load posts from /api/posts", err);
      setError(err?.message || String(err));
    }
  };

  useEffect(() => {
    getPost();
  }, []);

  return (
    <div>
      <Hero />
      <Search />
      <GameImage />
      {error ? (
        <div style={{ color: "red", padding: 8 }}>Error: {error}</div>
      ) : (
        posts && <Posts posts={posts} />
      )}
    </div>
  );
}
