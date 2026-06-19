import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { BlogType } from "../types/interface/Blog.interface";
import BlogCard from "../components/BlogCard";

const Author = () => {
  const { authorId } = useParams();
  const [blogs, setBlogs] = useState<BlogType[]>([]);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts?userId=${authorId}`)
      .then(res => res.json())
      .then((data: BlogType[]) => setBlogs(data));
  }, [authorId]);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">
        Author Blogs
      </h1>

      <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-4">
        {blogs.map((blog) => (
          <BlogCard key={blog.id} blog={blog} />
        ))}
      </div>
    </div>
  );
};

export default Author;