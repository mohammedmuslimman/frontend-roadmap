import { useNavigate } from "@remix-run/react";

const About = () => {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => {
        navigate(-1);
      }}
    >
      back
    </button>
  );
};

export default About;
