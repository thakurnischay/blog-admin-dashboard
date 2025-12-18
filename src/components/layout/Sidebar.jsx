import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white shadow-md hidden md:block">
      <h1 className="text-xl font-bold p-4">Admin Panel</h1>
      <nav className="p-4 space-y-2">
        <Link to="/" className="block hover:text-blue-600">
          Dashboard
        </Link>
        <Link to="/blogs" className="block hover:text-blue-600">
          Blogs
        </Link>
      </nav>
    </aside>
  );
}
