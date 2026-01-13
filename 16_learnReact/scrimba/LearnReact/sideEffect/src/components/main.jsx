import { useEffect, useState } from "react";
const Main = () => {
  const [meme, setMeme] = useState({
    topText: "if you need, you can",
    bottomText: "just doaa and work",
    imageUrl: "http://i.imgflip.com/1bij.jpg",
  });

  function change(event) {
    const { value, name } = event.currentTarget;
    setMeme((prevMeme) => ({ ...prevMeme, [name]: value }));
  }

  const [mems, setMems] = useState([]);

  useEffect(() => {
    fetch("https://api.imgflip.com/get_memes")
      .then((res) => res.json())
      .then((data) => setMems(data.data.memes));
  }, []);

  function newMeme() {
    const randomNumber = Math.floor(Math.random() * mems.length);
    const newMemeUrl = mems[randomNumber].url;
    setMeme((prev) => ({
      ...prev,
      imageUrl: newMemeUrl,
    }));
  }
  return (
    <main>
      <div className="form">
        <label>
          Top Text
          <input
            type="text"
            placeholder={meme.topText}
            name="topText"
            onChange={change}
          />
        </label>

        <label>
          Bottom Text
          <input
            type="text"
            placeholder={meme.bottomText}
            name="bottomText"
            onChange={change}
          />
        </label>
        <button onClick={newMeme}>Get a new meme image 🖼</button>
      </div>
      <div className="meme">
        <img src={meme.imageUrl} />
        <span className="top">{meme.topText}</span>
        <span className="bottom">{meme.bottomText}</span>
      </div>
    </main>
  );
};

export default Main;
