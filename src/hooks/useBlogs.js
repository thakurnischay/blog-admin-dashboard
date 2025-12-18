import { useEffect, useState } from "react";

const STORAGE_KEY = "blogs";

export default function useBlogs() {
  const [blogs, setBlogs] = useState([]);

  // Load blogs on page load
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setBlogs(JSON.parse(stored));
    }
  }, []);

  // Save blogs on change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(blogs));
  }, [blogs]);

  return { blogs, setBlogs };
}
