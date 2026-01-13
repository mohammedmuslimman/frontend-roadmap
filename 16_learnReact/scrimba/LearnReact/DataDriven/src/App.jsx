import Header from "./components/header";
import Main from "./components/main";
import Footer from "./components/footer";
const App = () => {
  const hours = new Date().getHours();
  let timeOfDay;

  if (hours < 12) {
    timeOfDay = "morning";
  } else if (hours >= 12 && hours < 14) {
    timeOfDay = "afternoon";
  } else if (hours < 21) {
    timeOfDay = "evening";
  } else {
    timeOfDay = "night";
  }
  return (
    <>
      <Header
        headerContent={{
          title: "FrontendFrameworks",
          paragraph: "Good " + timeOfDay,
        }}
      />
      <Main />
      <Footer />
    </>
  );
};

export default App;
