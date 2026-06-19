import { Link } from "react-router-dom";
import type { BlogProps } from "../types/type/components.type";

const BlogList: React.FC<BlogProps> = ({ blog }) => {
  return (
    <div className="border p-3 rounded flex gap-3">

      <img
        src={`https://picsum.photos/100/100?random=${blog.id}`}
        className="w-20 h-20 object-cover rounded"
        alt="thumb"
      />

      <div className="flex justify-between w-full items-center">
        <span>{blog.title}</span>

        <Link
          to={`/blogs/${blog.id}`}
          className="text-blue-500 underline"
        >
          View
        </Link>
      </div>
    </div>
  );
};

export default BlogList;