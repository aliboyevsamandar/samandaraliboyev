import { useEffect, useState } from "react";

export default function Contact() {
  const [contacts, setContacts] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    fetch(`${API_URL}/api/contacts`)
      .then((res) => {
        if (!res.ok) throw new Error("Xatolik yuz berdi");
        return res.json();
      })
      .then((data) => {
        setContacts(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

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
    <div className="flex flex-col justify-between w-full gap-12 p-6 mt-32 text-black border-2 border-black rounded-xl xl:flex-row dark:border-white dark:text-white md:p-12">
      <div className="w-full space-y-8 xl:w-1/2">
        <h1 className="text-4xl font-bold sm:text-5xl md:text-6xl anton-regular">
          Contact
        </h1>
        <p className="text-base sm:text-lg md:text-xl">
          Want to know more about me or just chat? Whatever it is, I’ll always
          be here to respond and keep the conversation going!
        </p>
        <h1 className="text-2xl font-semibold uppercase sm:text-3xl md:text-4xl">
          My social media accounts:
        </h1>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {contacts.map(({ _id, name, image, link }) => (
            <a
              key={_id}
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center px-6 py-6 space-y-2 transition-all duration-300 border-2 border-black cursor-pointer group dark:border-white rounded-xl hover:scale-105 hover:shadow-lg hover:shadow-black/20 dark:hover:shadow-white/20 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black"
            >
              <img src={image} className="object-cover size-28" alt={name} />
              <h1 className="text-xl font-semibold text-center uppercase sm:text-2xl">
                {name}
              </h1>
            </a>
          ))}
        </div>
      </div>

      <div className="w-full p-6 space-y-10 border-2 border-black xl:w-1/2 dark:border-white rounded-xl sm:p-8">
        <h1 className="text-2xl font-semibold sm:text-3xl md:text-4xl">
          You can send a message here
        </h1>
        <form className="space-y-6">
          <div className="space-y-1">
            <label className="text-lg font-medium sm:text-xl">Name:</label>
            <input
              type="text"
              placeholder="Your name"
              className="w-full px-4 py-3 transition-all duration-300 bg-transparent border border-black rounded-md outline-none dark:bg-black dark:border-white placeholder:font-light focus:border-blue-500 dark:focus:border-blue-400 focus:shadow-md focus:shadow-blue-200 dark:focus:shadow-blue-900"
            />
          </div>
          <div className="space-y-1">
            <label className="text-lg font-medium sm:text-xl">
              Phone or Email:
            </label>
            <input
              type="text"
              placeholder="Your phone or email"
              className="w-full px-4 py-3 transition-all duration-300 bg-transparent border border-black rounded-md outline-none dark:bg-black dark:border-white placeholder:font-light focus:border-blue-500 dark:focus:border-blue-400 focus:shadow-md focus:shadow-blue-200 dark:focus:shadow-blue-900"
            />
          </div>
          <div className="space-y-1">
            <label className="text-lg font-medium sm:text-xl">Message:</label>
            <textarea
              placeholder="Your message"
              rows={5}
              className="w-full px-4 py-3 transition-all duration-300 bg-transparent border border-black rounded-md outline-none dark:bg-black dark:border-white placeholder:font-light focus:border-blue-500 dark:focus:border-blue-400 focus:shadow-md focus:shadow-blue-200 dark:focus:shadow-blue-900"
            />
          </div>
          <button className="w-full py-3 text-xl font-semibold text-white transition-all duration-300 rounded-md bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 dark:text-black dark:from-white dark:via-gray-200 dark:to-gray-400 hover:scale-105 hover:shadow-lg hover:shadow-blue-300 dark:hover:shadow-gray-500">
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
