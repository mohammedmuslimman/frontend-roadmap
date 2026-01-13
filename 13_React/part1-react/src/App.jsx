import Properties from "./components/properties";
import Counter from "./components/state";
import Events from "./components/events";
import ConditionalRendering from "./components/conditionalRendering";
import ListsAndKeys from "./components/listsAndKeys";
import UseSates from "./components/hooks/useStates";
import UseEffects from "./components/hooks/useEffects";
function App() {
  const myAge = 21;
  return (
    <>
      <Properties myName="Mohammed" age={myAge} />
      <Counter />
      <Events />
      <ConditionalRendering />
      <ListsAndKeys />
      <UseSates />
      <UseEffects />
    </>
  );
}

export default App;
