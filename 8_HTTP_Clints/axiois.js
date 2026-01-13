const axios = require("axios");

async function getData() {
  try {
    const response = await axios.get(
      "https://jsonplaceholder.typicode.com/todos/1",
      {
        headers: {
          Authorization: "Bearer your_token_here",
        },
        timeout: 50000,
      }
    );

    // طباعة البيانات المسترجعة
    console.log("GET data:", response.data);
  } catch (error) {
    // التعامل مع الأخطاء
    if (error.response) {
      // تم استلام رد غير ناجح من الخادم
      console.error("Error status:", error.response.status);
      console.error("Error data:", error.response.data);
    } else if (error.request) {
      // لم يتم استلام أي رد من الخادم
      console.error("No response received:", error.request);
    } else {
      // حدث خطأ في إعداد الطلب
      console.error("Error:", error.message);
    }
  } finally {
    // تنفيذ بعد الانتهاء من الطلب
    console.log("GET request completed successfully");
  }
}

// استدعاء الدالة لجلب البيانات
getData();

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
    console.log("POST Data:", response.data);
  })
  .catch((error) => {
    console.error("Error:", error);
  })
  .finally(() => {
    console.log("POST fetch completed successfully");
  });

const requestTwo = axios.get("https://jsonplaceholder.typicode.com/todos/2");
const requestThree = axios.get("https://jsonplaceholder.typicode.com/todos/3");

axios
  .all([requestTwo, requestThree]) //هنا، axios.all() تُستخدم لتجميع الطلبات في مصفوفة. هذه الطريقة تسمح بإجراء الطلبات في وقت واحد بدلاً من انتظار كل طلب حتى يكتمل قبل البدء بالطلب التالي.
  .then(
    axios.spread((response1, response2) => {
      //axios.spread() تُستخدم لتفكيك الاستجابات من المصفوفة.
      console.log("Response 1:", response1.data);
      console.log("Response 2:", response2.data);
    })
  )
  .catch((error) => {
    console.error("Error in requests:", error);
  });
