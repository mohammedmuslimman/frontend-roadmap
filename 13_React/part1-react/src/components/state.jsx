import { useState } from "react";
const Counter = () => {
  const [count, setCounter] = useState(0);
  const increment = () => {
    setCounter(count + 1);
  };
  return (
    <>
      <button onClick={increment}>
        <h1>counter : {count} </h1>
      </button>
      <p>
        {" "}
        <input type="text" placeholder="Input-Text" onChange={increment} />
      </p>
    </>
  );
};

export default Counter;
