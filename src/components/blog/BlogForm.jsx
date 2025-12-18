import { useState } from "react";

const initialForm = {
  title: "",
  description: "",
  category: "",
  author: "",
  date: "",
  status: "Draft",
  image: "",
};

export default function BlogForm({ blogs, setBlogs }) {
  const [form, setForm] = useState(initialForm);
  const [preview, setPreview] = useState(null);
  const [imageError, setImageError] = useState("");
  const [isDirty, setIsDirty] = useState(false);

  // Handle text / select changes
  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setIsDirty(true);
  }

  // Handle image upload
  function handleImageChange(e) {
    const file = e.target.files[0];
    if (!file) return;

    // Validate type
    if (!["image/jpeg", "image/png"].includes(file.type)) {
      setImageError("Only JPG or PNG images are allowed");
      return;
    }

    // Validate size (1MB)
    if (file.size > 1024 * 1024) {
      setImageError("Image size must be less than 1MB");
      return;
    }

    setImageError("");

    const reader = new FileReader();
    reader.onload = () => {
      setPreview(reader.result);
      setForm({ ...form, image: reader.result });
      setIsDirty(true);
    };
    reader.readAsDataURL(file);
  }

  // Handle form submit
  function handleSubmit(e) {
    e.preventDefault();

    const newBlog = {
      ...form,
      id: Date.now(),
      isDeleted: false, // for soft delete (Brain Task)
    };

    setBlogs([...blogs, newBlog]);
    setForm(initialForm);
    setPreview(null);
    setIsDirty(false);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 rounded shadow space-y-3"
    >
      <h2 className="text-xl font-bold">Create Blog</h2>

      <input
        type="text"
        name="title"
        placeholder="Title"
        className="border p-2 w-full rounded"
        value={form.title}
        onChange={handleChange}
        required
      />

      <textarea
        name="description"
        placeholder="Description"
        className="border p-2 w-full rounded"
        value={form.description}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="category"
        placeholder="Category"
        className="border p-2 w-full rounded"
        value={form.category}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="author"
        placeholder="Author"
        className="border p-2 w-full rounded"
        value={form.author}
        onChange={handleChange}
        required
      />

      <input
        type="date"
        name="date"
        className="border p-2 w-full rounded"
        value={form.date}
        onChange={handleChange}
        required
      />

      <select
        name="status"
        className="border p-2 w-full rounded"
        value={form.status}
        onChange={handleChange}
      >
        <option value="Draft">Draft</option>
        <option value="Published">Published</option>
      </select>

      <input
        type="file"
        accept="image/png, image/jpeg"
        onChange={handleImageChange}
        className="border p-2 w-full rounded"
      />

      {imageError && (
        <p className="text-red-500 text-sm">{imageError}</p>
      )}

      {preview && (
        <img
          src={preview}
          alt="Preview"
          className="max-h-40 rounded"
        />
      )}

      <button
        type="submit"
        disabled={!isDirty}
        className={`px-4 py-2 rounded text-white ${
          isDirty
            ? "bg-blue-600 hover:bg-blue-700"
            : "bg-gray-400 cursor-not-allowed"
        }`}
      >
        Save Blog
      </button>
    </form>
  );
}
