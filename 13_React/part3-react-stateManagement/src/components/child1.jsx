import Child2 from "./child2";

const Child1 = ({ state, setState }) => {
  return (
    <>
      <Child2 state={state} setState={setState} />
    </>
  );
};
export default Child1;
