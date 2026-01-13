import { useState, useEffect } from "react";

const Header = () => {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    window.addEventListener("resize", function () {
      setWindowWidth(window.innerWidth);
    });
  }, []);
  return (
    <header className="header">
      <h1>Meme Generator </h1>
      <p> (Window width: {windowWidth})</p>
    </header>
  );
};

export default Header;
