/* eslint-disable react/prop-types */

const Pad = (props) => {
  return (
    <div
      style={{
        backgroundColor: props.color,
        opacity: props.on ? 1 : 0.2,
        transition: "opacity 0.5s ease-out",
      }}
      className={"pads"}
      onClick={() => props.toggle(props.id)}
    ></div>
  );
};

export default Pad;
