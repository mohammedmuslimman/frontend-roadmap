import { useState, useEffect } from "react";

const UseEffects = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // سيتم تنفيذ هذا الكود بعد كل تقديم للمكون أو تغيير في count
    alert(`Count has been updated to: ${count}`);
  }, [count]); // سيتم التحديث فقط عندما يتغير count

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>
        <p>
          {" "}
          Increment -{">"} {count}
        </p>
      </button>
    </div>
  );
};

export default UseEffects;
