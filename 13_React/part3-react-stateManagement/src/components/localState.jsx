import { useState } from "react";
const LocalState = () => {
  const [variable, change] = useState(0);
  const changeFunction = () => {
    change(variable + 1);
  };
  return (
    <>
      <p>LocalState: {variable}</p>
      <button
        className="border-2 rounded-lg hover:bg-blue-400"
        onClick={changeFunction}
      >
        Change the value of my variable
      </button>
    </>
  );
};

export default LocalState;
