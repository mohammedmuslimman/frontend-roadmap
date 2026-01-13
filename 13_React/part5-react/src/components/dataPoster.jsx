import { useState } from "react";

const DataPoster = () => {
  const [responseData, setResponseData] = useState(null);
  const [error, setError] = useState(null);

  const postData = () => {
    fetch("https://jsonplaceholder.typicode.com/todos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title: "New TODO", completed: false }),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        setResponseData(data);
      })
      .catch((error) => {
        setError(error);
      });
  };

  return (
    <div>
      <button onClick={postData}>إرسال بيانات جديدة</button>
      {responseData && (
        <div>
          <h1>البيانات المرسلة:</h1>
          <pre>{JSON.stringify(responseData, null, 2)}</pre>
        </div>
      )}
      {error && <div>حدث خطأ: {error.message}</div>}
    </div>
  );
};

export default DataPoster;
