import { BrowserRouter as R, Routes, Route } from "react-router-dom";
import Home from "./components/home";
import About from "./components/about";
import Nav from "./components/nav";
function App() {
  return (
    <>
      <R>
        <Nav />
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </R>
    </>
  );
}

export default App;
