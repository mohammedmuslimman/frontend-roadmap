import { useState } from "react";
import MyContext from "./components/myContext";
import Child from "./components/child";
const App = () => {
  const [v, f] = useState(0);
  return (
    <>
      <MyContext.Provider value={{ v, f }}>
        <Child />
      </MyContext.Provider>
    </>
  );
};

export default App;
