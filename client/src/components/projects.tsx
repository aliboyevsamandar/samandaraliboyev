import { FaLink, FaCode } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { motion } from "framer-motion";
import "swiper/swiper-bundle.css"
import { useEffect, useState } from "react";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    fetch(`${API_URL}/api/projects`)
      .then((res) => {
        if (!res.ok) throw new Error("xatolik");
        return res.json();
      })  
      .then((data) => {
        setProjects(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [API_URL]);

  if (loading) {
    return (
      <div className="flex items-center justify-center m-auto mt-72 -10 loader">
        <div className="circle"></div>
        <div className="circle"></div>
        <div className="circle"></div>
        <div className="circle"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="m-auto main_wrapper">
        <div className="main">
          <div className="antenna">
            <div className="antenna_shadow"></div>
            <div className="a1"></div>
            <div className="a1d"></div>
            <div className="a2"></div>
            <div className="a2d"></div>
            <div className="a_base"></div>
          </div>
          <div className="tv">
            <div className="cruve">
              <svg
                className="curve_svg"
                viewBox="0 0 189.929 189.929"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M70.343,70.343c-30.554,30.553-44.806,72.7-39.102,115.635l-29.738,3.951C-5.442,137.659,11.917,86.34,49.129,49.13 C86.34,11.918,137.664-5.445,189.928,1.502l-3.95,29.738C143.041,25.54,100.895,39.789,70.343,70.343z"></path>
              </svg>
            </div>
            <div className="display_div">
              <div className="screen_out">
                <div className="screen_out1">
                  <div className="screen">
                    <span className="notfound_text">Error :(</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="lines">
              <div className="line1"></div>
              <div className="line2"></div>
              <div className="line3"></div>
            </div>
            <div className="buttons_div">
              <div className="b1">
                <div></div>
              </div>
              <div className="b2"></div>
              <div className="speakers">
                <div className="g1">
                  <div className="g11"></div>
                  <div className="g12"></div>
                  <div className="g13"></div>
                </div>
                <div className="g"></div>
                <div className="g"></div>
              </div>
            </div>
          </div>
          <div className="bottom">
            <div className="base1"></div>
            <div className="base2"></div>
            <div className="base3"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <section className="py-12 mt-20 sm:py-16 sm:mt-28">
      <h1 className="text-3xl text-center text-black sm:text-5xl md:text-6xl anton-regular dark:text-white">
        My Projects
      </h1>

      <div className="mt-8 sm:mt-10">
        <Swiper
          spaceBetween={20}
          loop={true}
          autoplay={{
            delay: 2000,
            disableOnInteraction: false,
            reverseDirection: true,
          }}
          modules={[Autoplay]}
          breakpoints={{
            0: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {projects.map((proj: any) => (
            <SwiperSlide key={proj._id}>
              <ProjectCard project={proj} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: any }) {
  return (
    <div className="p-4 sm:p-6 lg:p-12">
      <motion.div
        whileHover={{ scale: 1.05, rotate: 1 }}
        transition={{ type: "spring", stiffness: 200 }}
        className="relative group p-[2px] sm:p-[3px] rounded-xl bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 animate-gradient-x"
      >
        <div className="relative z-10 flex flex-col h-full overflow-hidden bg-white dark:bg-black rounded-xl">
          <img
            className="object-cover w-full h-40 sm:h-48 lg:h-56"
            src={`${import.meta.env.VITE_API_URL}/uploads/${project.image}`}
            alt={project.title}
          />
          <div className="flex flex-col justify-between flex-1 px-3 py-4 sm:py-6 sm:px-4">
            <h1 className="mb-4 text-lg text-center uppercase sm:text-xl lg:text-2xl anton-regular line-clamp-1 dark:text-white sm:mb-6">
              {project.title}
            </h1>
            <div className="flex flex-wrap items-center justify-center gap-2 mt-auto sm:gap-3">
              <a href={project.link} target="_blank" rel="noreferrer">
                <button className="flex items-center justify-center gap-2 px-4 py-2 text-sm text-white transition bg-black rounded-md sm:text-base lg:text-lg dark:text-black sm:px-6 lg:px-8 dark:bg-white hover:opacity-80">
                  <FaLink />
                  Link
                </button>
              </a>
              <a
                href={project.codeLink || "https://t.me/samandaraliboyevweb"}
                target="_blank"
                rel="noreferrer"
              >
                <button className="flex items-center justify-center gap-2 px-4 py-2 text-sm text-black transition bg-white border-2 border-black rounded-md sm:text-base lg:text-lg dark:text-white sm:px-6 lg:px-8 dark:bg-black dark:border-white hover:opacity-80">
                  <FaCode />
                  Code
                </button>
              </a>
            </div>
          </div>
        </div>
        <div className="absolute transition duration-300 opacity-0 pointer-events-none -inset-1 rounded-xl blur-lg group-hover:opacity-60 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500"></div>
      </motion.div>
    </div>
  );
}
