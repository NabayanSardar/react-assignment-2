import { useEffect, useState } from "react";
import { Flame, Newspaper } from "lucide-react";
import type { BlogType } from "../types/interface/Blog.interface";
import BlogCard from "../components/BlogCard";
import BlogList from "../components/BlogList";
import HeroPost from "../components/HeroPost";

const Home = () => {
  const [blogs, setBlogs] = useState<BlogType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then(res => res.json())
      .then((data: BlogType[]) => {
        setBlogs(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="p-6">Loading...</p>;

  const trending = blogs.slice(0, 4);
  const popular = blogs.slice(5, 10);
  const featured = blogs.length > 0 ? blogs[0] : null;

  return (
    <div className="p-6">

      {featured && <HeroPost blog={featured} />}

      <section className="mb-8">
        <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Flame size={20} /> Trending Posts
        </h1>

        <div className="grid md:grid-cols-2 gap-4">
          {trending.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Newspaper size={20} /> Popular News
        </h1>

        <div className="space-y-3">
          {popular.map((blog) => (
            <BlogList key={blog.id} blog={blog} />
          ))}
        </div>
      </section>

    </div>
  );
};

export default Home;





