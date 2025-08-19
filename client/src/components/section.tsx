import Image from "../assets/samandaraliboyevanime.png";

export default function Section() {
  return (
    <div className="w-full space-y-6 dark:bg-black px-4">
      <h1 className="uppercase xl:text-6xl lg:text-5xl sm:text-4xl text-3xl 2xl:text-8xl dark:text-white mx-auto justify-center flex text-center bungee-outline-regular tracking-tighter">
        samandar aliboyev
      </h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 items-center gap-10">
        <div className="space-y-6 text-center lg:text-left">
          <h1 className="text-3xl sm:text-4xl dark:text-white text-black font-semibold">
            Hello I am <br /> Samandar Aliboyev
          </h1>
          <p className="text-lg sm:text-xl dark:text-gray-200 text-black">
            I want to work with more projects <br /> and help people with their
            problems
          </p>
        </div>
        <div className="flex justify-center">
          <img
            src={Image}
            alt="section visual"
            className="w-[220px] sm:w-[280px] md:w-[320px] lg:w-[360px] object-contain"
          />
        </div>
        <h1 className="anton-regular uppercase text-center lg:text-5xl text-2xl sm:text-3xl md:text-4xl dark:text-white text-black leading-relaxed">
          Keep calm, write code, <br /> drink coffee, and <br /> console.log
          everything
        </h1>
      </div>
    </div>
  );
}
