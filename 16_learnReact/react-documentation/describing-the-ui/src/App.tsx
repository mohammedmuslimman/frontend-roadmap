import H1 from "./headings";
import { Heading4 } from "./headings";
import List from "./list";

export default function App() {
  return (
    <>
      <H1 />
      <Heading4 />
      <div className="intro">
        <h1>Welcome to my website!</h1>
      </div>
      <p className="summary">
        You can find my thoughts here.
        <br />
        <br />
        <b>
          And <i>pictures</i>
        </b>{" "}
        of scientists!
      </p>
      <List />
    </>
  );
}
