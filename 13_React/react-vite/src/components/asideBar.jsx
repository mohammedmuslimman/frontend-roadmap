import logo from "../assets/images/image.png";

// eslint-disable-next-line no-unused-vars
const AsideBar = (props) => {
  return (
    <>
      <img
        src={logo}
        alt="muslim-logo"
        className="w-1/6 h-16 lg:w-2/12 lg:h-6/12  bg-purple-500 fixed top-0 right-0  -z-10 border-2 border-solid border-black"
      />

      <aside className="fixed right-0 cursor-pointer text-red-700  w-1/6 text-center z-0">
        <ul className="w-1/6 flex flex-col justify-evenly bg-yellow-400 h-screen text-center fixed">
          <li className="hover:bg-black hover:cursor-pointer hover:text-purple-500 hover:border-y-4 hover:border-solid hover:border-white pr-2">
            <a href="#header">Header</a>
          </li>
          <li className="hover:bg-green-800 hover:cursor-pointer hover:text-orange-500 hover:border-y-4 hover:border-solid hover:border-white pr-2">
            <a href="#article1">
              Article<span className="text-black">1</span>
            </a>
          </li>
          <li className="hover:bg-green-800 hover:cursor-pointer hover:text-orange-500 hover:border-y-4 hover:border-solid hover:border-white pr-2">
            <a href="#article2">
              Article<span className="text-black">2</span>
            </a>
          </li>
          <li className="hover:bg-green-800 hover:cursor-pointer hover:text-orange-500 hover:border-y-4 hover:border-solid hover:border-white pr-2">
            <a href="#article3">
              Article<span className="text-black">3</span>
            </a>
          </li>
          <li className="hover:bg-gray-800 hover:cursor-pointer hover:text-purple-500 hover:border-y-4 hover:border-solid hover:border-white pr-2">
            <a href="#footer">Footer</a>
          </li>
        </ul>
      </aside>
    </>
  );
};

export default AsideBar;
