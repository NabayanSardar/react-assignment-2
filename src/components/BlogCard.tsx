import { Link } from "react-router-dom";
import type { BlogProps } from "../types/type/components.type";

const BlogCard: React.FC<BlogProps> = ({ blog }) => {
  return (
    <div className="border p-4 rounded shadow">

      <img
        src={`https://picsum.photos/400/200?random=${blog.id}`}
        className="w-full h-40 object-cover mb-2 rounded"
        alt="blog"
      />

      <h2 className="font-semibold">{blog.title}</h2>

      <Link
        to={`/blogs/${blog.id}`}
        className="text-blue-500 underline"
      >
        Read More
      </Link>
    </div>
  );
};

export default BlogCard;