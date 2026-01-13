import imageLogo from "../assets/images/image.png";

const FooterContent = () => {
  return (
    <footer
      id="footer"
      className="flex justify-between relative -mt-6 border-2 border-solid border-black"
    >
      <img
        src={imageLogo}
        alt="muslim-logo"
        className="w-14 h-10 bg-purple-500"
      />
      <address className="flex justify-evenly items-center cursor-none w-full text-purple-500 text-sm  bg-gray-800 h-10">
        <p className="hover:scale-150">Mohammed</p>
        <p className="hover:scale-110">01284961348</p>
        <p className="hover:scale-125">Egypt</p>
      </address>
    </footer>
  );
};

export default FooterContent;
