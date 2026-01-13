const ConditionalRendering = () => {
  const logIn = true;
  const logOut = false;
  // if (logIn && !logOut) {
  //   return <p>Welcome</p>;
  // } else {
  //   return <p>Please Log In</p>;
  // }
  return <p>{logIn && !logOut ? "Welcome" : "Please Log In"}</p>;
};

export default ConditionalRendering;
