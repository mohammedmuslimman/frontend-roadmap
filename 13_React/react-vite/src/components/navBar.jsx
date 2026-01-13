const NavBar = () => {
  return (
    <nav className="border-b-2 rounded-sm border-solid border-white">
      <ul className="flex justify-evenly items-center bg-purple-600 text-black font-serif text-xl">
        <li className="hover:bg-yellow-400 hover:cursor-pointer hover:text-red-700 hover:border-x-4 hover:border-solid hover:border-white px-4">
          Aside
        </li>
        <li className="hover:bg-blue-800 hover:cursor-pointer hover:text-white hover:border-x-4 hover:border-solid hover:border-white px-4">
          <a href="#main">Main</a>
        </li>
        <li className="hover:bg-green-800 hover:cursor-pointer hover:text-orange-500 hover:border-x-4 hover:border-solid hover:border-white px-4">
          <a href="#article">Article</a>
        </li>
      </ul>
    </nav>
  );
};

export default NavBar;
