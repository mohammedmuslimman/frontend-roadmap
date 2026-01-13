export default function Heading1() {
  const isTrue = true;
  return (
    <>
      <h1>
        {isTrue ? "Peace be upon you." + " ✅" : "peace upon you mohammed"}
      </h1>
    </>
  );
}

export function Heading4() {
  const isTrue = true;
  const myName = "Mohammed";
  return (
    <>
      <h6 style={{ backgroundColor: "green", color: "orange" }}>
        {isTrue && `Peace upon you  ${myName}`}
      </h6>
    </>
  );
}
