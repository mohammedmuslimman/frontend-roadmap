const About = () => {
  return (
    <>
      <main className="flex flex-col justify-evenly items-center leading-relaxed bg-black text-white mt-10 text-xs rounded-3xl text-center">
        <h1 className="text-orange-600 p-5 bg-gray-600 w-full">
        peace be upon you.
        </h1>
        <address className="w-full mt-10">
          <section className="bg-yellow-500 w-full p-5">
            <p>My Name Is Mohammed</p>
            <p>I Am Muslim</p>
            <p>I Learning Front-End</p>
          </section>
          <section className="flex flex-row flex-nowrap justify-around items-center mt-10 h-80 ">
            <p className="box-border bg-blue-950 w-1/2 h-full p-5 rounded-xl hover:w-3/4">
              I learned{" "}
              <ul>
                <li key="1">HTML</li>
                <li key="2">CSS</li>
                <li key="3">JS</li>
                <li key="4">POSTCSS</li>
                <li key="5">TAILWIND</li>
                <li key="6">UI-DESIGN</li>
                <li key="7">GIT-GITHUB</li>
                <li key="8">BROWSER-DEV-TOOLS</li>
                <li key="9">MARKDOWN</li>
                <li key="10">EMMET-PRETTIER-ESLINT</li>
                <li key="11">HTTP-CLINT</li>
                <li key="12">CHATGPT</li>
                <li key="13">VITE</li>
              </ul>
            </p>
            <p className="w-1/2 h-full  bg-blue-500 rounded-xl flex justify-center items-center text-xl hover:w-3/4">
              <span>learning -{">"} REACT</span>
            </p>
          </section>
        </address>
      </main>
    </>
  );
};

export default About;
