import { useState } from "react";

const App = () => {
  const [count, setCount] = useState(0);
  const changeSetCount = () => {
    setCount((count) => count + 1);
    setCount((count) => count + 1);
    setCount((count) => count + 1);
  };
  return (
    <>
      <button onClick={changeSetCount}>
        Counter{" -> "} {count}
      </button>
    </>
  );
};

export default App;
