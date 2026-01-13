import { gsap } from "gsap";
import { useEffect } from "react";

const Html = () => {
  useEffect(() => {
    const tl = gsap.timeline();
    tl.to("article", {
      duration: 1,
      delay: 0,
      boxShadow: "0px 0px 5px 20px #fff inset",
      scale: 1.1,
      repeat: 1,
      yoyo: true,
      ease: "ease-in",
      stagger: 0.33,
    })
      .to(
        "h1",
        {
          duration: 1,
          delay: 0,
          scale: 1.6,
          color: "black",
          repeat: 1,
          yoyo: true,
          ease: "ease-in",
          stagger: 0.33,
        },
        0
      )
      .to(
        "p",
        {
          duration: 1,
          delay: 0,
          scale: 1.1,
          color: "black",
          repeat: 1,
          yoyo: true,
          ease: "ease-in",
          stagger: 0.33,
        },
        0
      );
  }, []);

  return (
    <>
      <main className="grid sm:grid-rows-3 md:grid-cols-3 lg:grid-cols-3 p-10  gap-7 bg-gray-500">
        <article className="bg-red-500 text-gray-200 flex flex-col text-center p-10 rounded-xl">
          <h1 className="mb-7 text-2xl text-white">HTML</h1>
          <p className="text-sm">
            HTML is the standard markup language for creating web pages.
          </p>
        </article>

        <article className="bg-blue-600 text-gray-200 flex flex-col text-center p-10 rounded-xl">
          <h1 className="mb-7 text-2xl text-white">Css</h1>
          <p className=" text-sm">
            CSS stands for Cascading Style Sheets. It is a language used to
            describe the visual appearance of web pages.
          </p>
        </article>

        <article className="bg-yellow-400 text-gray-200 flex flex-col text-center  p-10 rounded-xl">
          <h1 className="mb-7 text-2xl text-white">Js</h1>
          <p className="text-sm">
            JavaScript is a high-level, interpreted programming language that
            adds interactivity to web pages.
          </p>
        </article>
      </main>
    </>
  );
};

export default Html;
