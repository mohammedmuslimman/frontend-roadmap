import { useContext } from "react";
import MyContext from "./myContext";

const Child2 = () => {
  const { v, f } = useContext(MyContext);
  const changeFunction = () => {
    f(v + 1);
  };
  return (
    <>
      <h2>
        Counter -{"> "} {v}
      </h2>
      <button onClick={changeFunction}>Update State</button>
    </>
  );
};

export default Child2;
