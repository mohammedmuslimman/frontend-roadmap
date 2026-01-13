import Sound from "./components/sound";
import Clock from "./components/clock";
import Gallery from "./components/gallery";
import Search from "./components/search";
import Call from "./components/call";
import MyFiles from "./components/myFiles";
import Battery from "./components/battery";
import Wifi from "./components/wifi";
import Top from "./components/top";
import Network from "./components/network";

const App = () => {
  return (
    <>
      <button className="high"></button>
      <button className="low"></button>
      <main>
        <header className="flex justify-between">
          <Battery />
          <Wifi />
          <Top />
          <Network />
        </header>
        <article className="article flex gap-5">
          <Sound />
          <Clock />
          <Gallery />
        </article>
        <article className="article flex gap-5">
          <Search />
        </article>
        <article className="article flex gap-20">
          <Call />
          <MyFiles />
        </article>
      </main>
    </>
  );
};

export default App;
