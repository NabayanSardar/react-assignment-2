import { Link } from "react-router-dom";
import type { BlogProps } from "../types/type/components.type";

const HeroPost: React.FC<BlogProps> = ({ blog }) => {
  return (
    <section className="mb-8">
      <div className="bg-gray-100 rounded shadow overflow-hidden">

        <img
          src={`https://picsum.photos/800/400?random=${blog.id}`}
          className="w-full h-60 object-cover"
          alt="featured"
        />

        <div className="p-4">
          <h1 className="text-2xl font-bold">{blog.title}</h1>
          <p>{blog.body.slice(0, 100)}...</p>

          <Link
            to={`/blogs/${blog.id}`}
            className="text-blue-500 underline"
          >
            Read Full Article
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroPost;