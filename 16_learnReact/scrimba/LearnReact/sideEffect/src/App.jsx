import { useState, useEffect } from "react";
import Header from "./components/header";
import Main from "./components/main";
const App = () => {
  const [starWarsData, setStarWarsData] = useState(null);
  const [count, setCount] = useState(1);
  useEffect(() => {
    fetch(`https://swapi.dev/api/people/${count}`)
      .then((res) => res.json())
      .then((data) => setStarWarsData(data));
  }, [count]);
  function nextCharacter() {
    count < 7 ? setCount((prev) => prev + 1) : setCount(1);
  }

  return (
    <>
      <Header />
      <Main />
      <section>
        <button onClick={nextCharacter}>Next Character</button>
        <pre>{JSON.stringify(starWarsData, null, 2)}</pre>
      </section>
    </>
  );
};

export default App;
