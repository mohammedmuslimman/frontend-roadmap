import logo from "../assets/images/image.png";

const Header = () => {
  return (
    <header
      id="header"
      className="flex justify-between border-2 rounded-sm border-solid border-black border-b-2 border-b-white"
    >
      <img
        src={logo}
        alt="muslim-logo"
        className="w-14 h-10 bg-purple-500 border-b-2 border-solid border-black"
      />
      <h1 className=" w-full text-purple-500 text-3xl text-center bg-black h-10">
      Peace be upon you.{" "}
      </h1>
    </header>
  );
};

export default Header;
