import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowUpAZ, ArrowDownAZ } from "lucide-react";
import type { BlogType } from "../types/interface/Blog.interface";
import BlogCard from "../components/BlogCard";

const Blog = () => {
  const [blogs, setBlogs] = useState<BlogType[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();

  const sort = searchParams.get("sort");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then(res => res.json())
      .then((data: BlogType[]) => {
        setBlogs(data);
        setLoading(false);
      });
  }, []);

  let sortedBlogs = [...blogs];

  if (sort === "asc") {
    sortedBlogs.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sort === "desc") {
    sortedBlogs.sort((a, b) => b.title.localeCompare(a.title));
  }

  if (loading) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-4">All Blogs</h1>

      <div className="mb-4 flex gap-3">
        <button
          onClick={() => setSearchParams({ sort: "asc" })}
          className="bg-blue-500 text-white px-3 py-1 rounded flex items-center gap-1"
        >
          <ArrowUpAZ size={16} /> Sort Asc
        </button>

        <button
          onClick={() => setSearchParams({ sort: "desc" })}
          className="bg-red-500 text-white px-3 py-1 rounded flex items-center gap-1"
        >
          <ArrowDownAZ size={16} /> Sort Desc
        </button>
      </div>

      <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-4">
        {sortedBlogs.map((blog) => (
          <BlogCard key={blog.id} blog={blog} />
        ))}
      </div>

    </div>
  );
};

export default Blog;
