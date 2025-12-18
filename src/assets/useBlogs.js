import { useEffect, useState } from "react";

const STORAGE_KEY = "blogs";

export default function useBlogs() {
  const [blogs, setBlogs] = useState([]);

  // Load blogs on app start
  useEffect(() => {
    const storedBlogs = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (storedBlogs) {
      setBlogs(storedBlogs);
    }
  }, []);

  // Save blogs whenever they change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(blogs));
  }, [blogs]);

  return { blogs, setBlogs };
}
