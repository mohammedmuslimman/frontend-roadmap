import { Link } from "react-router-dom";
const Nav = () => {
  return (
    <nav className="bg-gray-700 flex justify-evenly sticky top-0">
      <Link to="/home" className="hover:bg-orange-600 p-5 text-white">
        Home
      </Link>
      <Link to="/about" className="hover:bg-black p-5 text-white">
        About
      </Link>
    </nav>
  );
};

export default Nav;
