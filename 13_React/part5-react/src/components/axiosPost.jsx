import { useState } from "react";
import axios from "axios";

const AxiosPost = () => {
  const [responseData, setResponseData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const postData = () => {
    setLoading(true);
    axios
      .post(
        "https://jsonplaceholder.typicode.com/todos",
        {
          title: "New TODO",
          completed: false,
        },
        {
          headers: {
            "Content-Type": "application/json", // تحديد نوع المحتوى
            Authorization: "Bearer your_token_here", // مثال على إضافة رأس التفويض
          },
        }
      )
      .then((response) => {
        setResponseData(response.data);
        console.log("POST Data:", response.data);
      })
      .catch((error) => {
        setError(error);
        console.error("Error:", error);
      })
      .finally(() => {
        setLoading(false);
        console.log("POST request completed successfully");
      });
  };

  return (
    <div>
      <button onClick={postData} disabled={loading}>
        إرسال بيانات جديدة
      </button>

      {loading && <div>جاري إرسال البيانات...</div>}

      {responseData && (
        <div>
          <h2>البيانات المرسلة:</h2>
          <pre>{JSON.stringify(responseData, null, 2)}</pre>
        </div>
      )}

      {error && <div>حدث خطأ: {error.message}</div>}
    </div>
  );
};

export default AxiosPost;
