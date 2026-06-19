import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { User } from "lucide-react";
import type { BlogType } from "../types/interface/Blog.interface";

const BlogDetails = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState<BlogType | null>(null);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then(res => res.json())
      .then((data: BlogType) => setBlog(data));
  }, [id]);

  if (!blog) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <img
        src={`https://picsum.photos/800/400?random=${blog.id}`}
        className="w-full h-60 object-cover mb-4"
        alt="img"
      />

      <h1 className="text-2xl font-bold">{blog.title}</h1>
      <p className="mt-3">{blog.body}</p>

      <Link
        to={`/author/${blog.userId}`}
        className="text-blue-500 underline mt-4 flex items-center gap-1"
      >
        <User size={16} />
        View Author Posts
      </Link>
    </div>
  );
};

export default BlogDetails;
