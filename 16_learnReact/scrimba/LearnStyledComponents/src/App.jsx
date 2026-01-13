import styled from "styled-components";
import MainContent from "./mainContent";

const Title = styled.h1`
  color: #b19cd9;
  text-align: center;
`;
const SubTitle = styled(Title)`
  color: #c2adea;
  font-weight: bold;
  font-size: 20px;
  margin-top: -21px;
`;
const App = () => {
  return (
    <>
      <Title>Progress Tracker</Title>
      <SubTitle>(The Weak)</SubTitle>
      <MainContent toDay="SA" />
    </>
  );
};

export default App;
