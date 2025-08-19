import aboutBg from "../assets/aboutbg.svg";
import about from "../assets/about.svg";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="m-auto mt-32 bg-white dark:bg-black">
      <div className="grid items-center justify-between w-auto max-w-xl grid-cols-1 gap-12 px-6 py-12 mx-auto xl:grid-cols-2 xl:max-w-6xl">
        <div className="max-w-xl space-y-8">
          <span className="flex items-end gap-3 text-5xl text-black anton-regular dark:text-white sm:text-6xl">
            About <h1 className="text-gray-500">Me</h1>
          </span>
          <p className="text-lg font-semibold leading-relaxed text-black sm:text-xl dark:text-white">
            I am Samandar Aliboyev — a full-stack developer working with modern
            web technologies. I develop user-friendly, fast, and functional web
            applications using React, Node.js, and MongoDB. I always strive to
            write clean and understandable code. Working on new ideas, finding
            solutions to problems, and continuous growth inspire me.
          </p>
          <Link to="/contact" className="flex items-center">
            <button className="dark:bg-white bg-black dark:text-black text-white rounded-md py-4 px-6 anton-regular hover:scale-[1.06] transition duration-300">
              Contact with me
            </button>
          </Link>
        </div>
        <div className="relative w-full max-w-[500px] h-[400px]">
          <img
            src={aboutBg}
            alt="Background"
            className="absolute top-0 left-0 z-0 object-contain w-full h-full"
          />
          <img
            src={about}
            alt="Me"
            className="absolute top-10 left-10 w-[80%] object-contain z-10"
          />
        </div>
      </div>
    </div>
  );
}
