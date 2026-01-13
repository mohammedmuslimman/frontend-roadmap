import { Link, NavLink } from "@remix-run/react";

const Home = () => {
  return (
    <>
      <Link to="/about" prefetch="intent">
        Go to About
      </Link>
      <br />
      <NavLink to="/about" end viewTransition>
        About
      </NavLink>
    </>
  );
};

export default Home;
