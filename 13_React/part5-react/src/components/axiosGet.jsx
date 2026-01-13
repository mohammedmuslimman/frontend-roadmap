import { useState, useEffect } from "react";
import axios from "axios";

const AxiosGet = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getData = async () => {
      try {
        // إجراء طلب GET مع إعدادات إضافية
        const response = await axios.get(
          "https://jsonplaceholder.typicode.com/todos/1",
          {
            headers: {
              Authorization: "Bearer your_token_here", // رأس تفويض افتراضي
            },
            timeout: 50000, // تعيين مدة المهلة إلى 5 ثوانٍ
          }
        );
        // طباعة البيانات المسترجعة
        setData(response.data);
      } catch (error) {
        // التعامل مع الأخطاء
        if (error.response) {
          // تم استلام رد غير ناجح من الخادم
          setError(
            `Error status: ${error.response.status} - Error data: ${error.response.data}`
          );
        } else if (error.request) {
          // لم يتم استلام أي رد من الخادم
          setError("No response received.");
        } else {
          // حدث خطأ في إعداد الطلب
          setError(`Error: ${error.message}`);
        }
      } finally {
        // تحديث حالة التحميل بعد إتمام الطلب
        setLoading(false);
      }
    };

    getData();
  }, []); // [] تعني أن هذه الدالة ستنفذ مرة واحدة فقط عند تحميل المكون

  if (loading) return <div>جاري تحميل البيانات...</div>;
  if (error) return <div>حدث خطأ: {error}</div>;

  return (
    <div>
      <h1>axios Get</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
};

export default AxiosGet;
