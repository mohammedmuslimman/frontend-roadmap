import Header from "./components/header";
import NavBar from "./components/navBar";
import AsideBar from "./components/asideBar";
import MainContent from "./components/mainContent";
import Articles from "./components/articles";
import FooterContent from "./components/footerContent";

const App = () => {
  return (
    <>
      <Header />
      <NavBar />
      <AsideBar />
      <MainContent />
      <Articles />
      <FooterContent />
    </>
  );
};

export default App;
