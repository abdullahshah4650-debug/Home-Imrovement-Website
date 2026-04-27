import React from "react";
import Button from "../Components/Button";
import axios from "axios";
import { useEffect, useState } from "react";

const Blog = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await axios.get(
          "https://jsonplaceholder.typicode.com/posts",
        );

        setBlogs(res.data);
        setLoading(false);
      } catch (error) {
        console.log(error);
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  if (loading) {
    return <p className="text-center mt-10">Loading blogs...</p>;
  }
  return (
    <div
      id="blog"
      className="w-full min-h-screen flex flex-col items-center bg-[#f5f5ff] px-4 py-10"
    >
      <h1 className="text-4xl md:text-6xl font-extrabold text-[#784CA9]">
        Blog
      </h1>

      <p className="text-gray-600 mt-4 text-lg md:text-xl">
        We are working on something amazing 🚀
      </p>

      <h2 className="text-2xl md:text-3xl font-semibold mt-6 text-gray-800">
        Latest Posts
      </h2>
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {blogs.slice(0, 9).map((blog) => (
          <div
            key={blog.id}
            className="bg-white p-4 rounded-xl shadow-md text-left"
          >
            <h3 className="font-bold text-lg text-[#784CA9]">{blog.title}</h3>
            <p className="text-gray-600 mt-2">
              {blog.body.substring(0, 100)}...
            </p>
          </div>
        ))}
      </div>
      <div className="mt-10">
        <Button
          text="Go Back Home"
          onClick={() => (window.location.href = "#")}
        />
      </div>
    </div>
  );
};
export default Blog;
