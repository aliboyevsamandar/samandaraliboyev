import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { motion } from "framer-motion";
import "swiper/swiper-bundle.css"
import { useEffect, useState } from "react";
interface Skill {
  _id?: string;
  name: string;
  image: string;
}

export default function Skills() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    fetch(`${API_URL}/api/skills`)
      .then((res) => {
        if (!res.ok) throw new Error("Xatolik");
        return res.json();
      })
      .then((data: Skill[]) => {
        setSkills(data);
        setLoading(false);
      })
      .catch((err: Error) => {
        setError(err.message);
        setLoading(false);
      });
  }, [API_URL]);

  if (loading)
    return (
      <div className="flex items-center justify-center m-auto mt-72 -10 loader">
        <div className="circle"></div>
        <div className="circle"></div>
        <div className="circle"></div>
        <div className="circle"></div>
      </div>
    );

  if (error)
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

  return (
    <section className="py-16 mt-28">
      <h2 className="mb-12 text-4xl font-bold text-center text-black dark:text-white sm:text-5xl md:text-6xl anton-regular">
        My Skills
      </h2>

      <Swiper
        slidesPerView={4}
        spaceBetween={30}
        loop={true}
        modules={[Autoplay]}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
        breakpoints={{
          320: { slidesPerView: 2 },
          640: { slidesPerView: 3 },
          1024: { slidesPerView: 4 },
        }}
        className="px-5 py-12"
      >
        {skills.map((skill, index) => (
          <SwiperSlide key={skill._id ?? index}>
            <motion.div
              whileHover={{ scale: 1.05, rotate: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="relative group p-[2px] rounded-xl bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 animate-gradient-x"
            >
              <div className="flex flex-col items-center h-full gap-3 p-6 transition-colors duration-300 bg-white dark:bg-black rounded-xl">
                <img
                  src={`${API_URL}/uploads/${skill.image}`}
                  alt={skill.name}
                  className="object-cover w-16 h-16 mx-auto drop-shadow-lg"
                />
                <span className="font-semibold text-gray-900 uppercase text-md dark:text-gray-100">
                  {skill.name}
                </span>
              </div>
              <div className="absolute transition duration-300 opacity-0 -inset-1 rounded-xl blur-lg group-hover:opacity-70 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500"></div>
            </motion.div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
