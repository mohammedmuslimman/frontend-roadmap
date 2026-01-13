const Footer = () => {
  const names = ["Vite", "React", "Remix"];
  const namesElements = names.map((ele) => {
    return (
      <p id={ele} key={ele}>
        {ele}
      </p>
    );
  });
  return <footer>{namesElements}</footer>;
};

export default Footer;
