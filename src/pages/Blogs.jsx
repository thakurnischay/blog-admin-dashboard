import { useState } from "react";
import BlogForm from "../components/blog/BlogForm";
import useBlogs from "../hooks/useBlogs";

export default function Blogs() {
    const [search, setSearch] = useState("");
const [currentPage, setCurrentPage] = useState(1);
const [perPage, setPerPage] = useState(5);
  const { blogs, setBlogs } = useBlogs();

  function handleDelete(id) {
    const updated = blogs.map(blog =>
      blog.id === id ? { ...blog, isDeleted: true } : blog
    );
    setBlogs(updated);
  }

  const visibleBlogs = blogs
  .filter(blog => !blog.isDeleted)
  .filter(blog =>
    blog.title.toLowerCase().includes(search.toLowerCase()) ||
    blog.author.toLowerCase().includes(search.toLowerCase())
  );
const totalPages = Math.ceil(visibleBlogs.length / perPage);
  const startIndex = (currentPage - 1) * perPage;
  const paginatedBlogs = visibleBlogs.slice(
    startIndex,
    startIndex + perPage
  );

    return (
  <div className="space-y-6">
    {/* Blog Form */}
    <BlogForm blogs={blogs} setBlogs={setBlogs} />

    {/* Search + List + Pagination */}
    <div className="bg-white p-4 rounded shadow">
      {/* Search & per-page UI */}
      <div className="flex flex-col md:flex-row gap-3 mb-4">
        <input
          type="text"
          placeholder="Search by title or author"
          className="border p-2 rounded w-full"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
        />

        <select
          className="border p-2 rounded w-32"
          value={perPage}
          onChange={(e) => {
            setPerPage(Number(e.target.value));
            setCurrentPage(1);
          }}
        >
          <option value={5}>5 / page</option>
          <option value={10}>10 / page</option>
        </select>
      </div>

      {/* Blog list */}
      {paginatedBlogs.length === 0 && <p>No blogs yet.</p>}

      <ul className="space-y-3">
        {paginatedBlogs.map((blog) => (
          <li key={blog.id} className="border p-3 rounded">
            <div className="flex justify-between items-center">
              <div>
                <strong>{blog.title}</strong>
                <div className="text-sm text-gray-600">
                  {blog.author} — {blog.status}
                </div>
              </div>

              <button
                onClick={() =>
                  setBlogs(
                    blogs.map((b) =>
                      b.id === blog.id
                        ? { ...b, isDeleted: true }
                        : b
                    )
                  )
                }
                className="text-red-600 hover:underline"
              >
                Delete
              </button>
            </div>

            {blog.image && (
              <img
                src={blog.image}
                alt={blog.title}
                className="mt-2 max-h-32 rounded"
              />
            )}
          </li>
        ))}
      </ul>

      {/* Pagination */}
      <div className="flex gap-2 justify-center mt-4">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((p) => p - 1)}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          Prev
        </button>

        <span className="px-3 py-1">
          Page {currentPage} of {totalPages || 1}
        </span>

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((p) => p + 1)}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  </div>
);
}
