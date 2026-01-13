import { useState } from "react";
import LocalState from "./components/localState";
import Child1 from "./components/child1";
function App() {
  const [v, f] = useState(0);
  return (
    <>
      <LocalState />
      <Child1 state={v} setState={f} />
    </>
  );
}

export default App;
