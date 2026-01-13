import styled from 'styled-components';

const Button = styled.button`
  background: blue;
  color: white;
  padding: 10px 20px;
  border-radius: 5px;
  border: none;

  &:hover {
    background: darkblue;
  }
`;

const App1 = () => {
  const handleClick = () => {
    alert("And peace be upon you and God's mercy and blessings.");
  };
  return <Button onClick={handleClick}>peace upon you mohammed</Button>;
};

export default App1;
