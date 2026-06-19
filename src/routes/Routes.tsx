import { createBrowserRouter } from "react-router-dom";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import Home from "../pages/Home";
import WeatherApp from "../pages/WeatherApp";
import JokeGenerator from "../pages/JokeGenerator";
import Blog from "../pages/Blog";
import BlogDetails from "../pages/BlogDetails";
import Author from "../pages/Author"; 
import Wrapper from "../layout/Wrapper";
import NotFound from "../pages/NotFound";

const Routes = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/",
    element: <Wrapper />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "weather-app",
        element: <WeatherApp />,
      },
      {
        path: "blogs", // Blog List
        element: <Blog />,
      },
      {
        path: "blogs/:id", // Blog Details
        element: <BlogDetails />,
      },
      {
        path: "author/:authorId", // Author Blogs
        element: <Author />,
      },
      {
        path: "joke-generator",
        element: <JokeGenerator />,
      },
    ],
  },

  {
    path: "*",
    element: <NotFound />,
  },
]);

export default Routes;
