const Child2 = ({ state, setState }) => {
  const changeFunction = () => {
    setState(state + 1);
  };
  return (
    <>
      <p>my counter is: {state}</p>
      <button
        className="border-2 rounded-lg hover:bg-blue-400"
        onClick={changeFunction}
      >
        change
      </button>
    </>
  );
};

export default Child2;
