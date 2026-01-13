import { useState } from "react";
const UseStates = () => {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("peace upon you Mohammed");
  const [items, setItems] = useState([]);

  const addItem = () => {
    const newItem = `Item `; //${items.length + 1}
    setItems([...items, newItem]);
  };
  return (
    <div>
      <h1 className="ml-14">Count: {count}</h1>
      <button
        className="bg-green-600 m-4 hover:scale-125"
        onClick={() => setCount(count + 1)}
      >
        Increase
      </button>
      <button
        className="bg-red-600 m-4 hover:scale-75"
        onClick={() => setCount(count - 1)}
      >
        Decrease
      </button>
      <p>
        <button
          onClick={() => {
            setText("And peace be upon you and God's mercy and blessings.");
          }}
        >
          <h1> {text} </h1>
        </button>
      </p>
      <ul>
        {items.map((item, index) => (
          <li key={index}>
            {item}
            {index + 1}
          </li>
        ))}
      </ul>
      <button onClick={addItem}>Add Item</button>
    </div>
  );
};

export default UseStates;
