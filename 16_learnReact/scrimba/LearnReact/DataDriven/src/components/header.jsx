const Header = (whatEver) => {
  // whatever is object the pass from the parent so can i destructure {heading , timeOfDay}
  return (
    <>
      <header>
        <p>({whatEver.headerContent.paragraph})</p>
        <h1>{whatEver.headerContent.title}</h1>
      </header>
    </>
  );
};

export default Header;
