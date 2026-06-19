import { NavLink } from 'react-router-dom'
// import logo from "../assets/hero.png"

const Header = () => {
  return (
    <nav className="flex justify-between items-center bg-gray-900 px-6 py-3 shadow">


      <div className="flex items-center gap-2">
        {/* <img src={logo} alt="logo" className="w-8 h-8" /> */}
        <h1 className="font-bold text-white text-lg">React Assignment 2</h1>
      </div>

      <div className="flex gap-5">
        
        <NavLink to="/">
          {({ isActive }) => (
            <span className={isActive ? "font-bold text-red-500" : "text-gray-400"}>
              Home
            </span>
          )}
        </NavLink>

        <NavLink to="/blogs">
          {({ isActive }) => (
            <span className={isActive ? "font-bold text-red-500" : "text-gray-400"}>
              Blogs
            </span>
          )}
        </NavLink>

        <NavLink to="/weather-app">
          {({ isActive }) => (
            <span className={isActive ? "font-bold text-red-500" : "text-gray-400"}>
              Weather App
            </span>
          )}
        </NavLink>

        <NavLink to="/joke-generator">
          {({ isActive }) => (
            <span className={isActive ? "font-bold text-red-500" : "text-gray-400"}>
              Joke Generator
            </span>
          )}
        </NavLink>

      </div>
    </nav>
  )
}

export default Header




