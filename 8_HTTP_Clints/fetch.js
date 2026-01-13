async function fetchData() {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/todos/1"
    );
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const data = await response.json();
    console.log("GET data", data);
  } catch (error) {
    console.error("Fetch error:", error);
  } finally {
    console.log("GET fetch completed successfully");
  }
}

fetchData();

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
    return response.json(); // تحويل الاستجابة إلى JSON
  })
  .then((data) => {
    console.log("POST Data:", data);
  })
  .catch((error) => {
    console.error("Fetch error:", error);
  })
  .finally(() => {
    console.log("POST fetch completed successfully");
  });
