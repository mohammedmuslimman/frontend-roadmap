import styled from "styled-components";

const Section = styled.section`
  background-color: ${({ toDay }) => (toDay ? "green" : "white")};
  border: solid 3px grey;
  margin: 4px;
  width: 300px;
  height: 50px;
  border-radius: 10px;
  display: flex;
  justify-content: left;
  font-size: 40px;
  color: #ff6961;
`;

const WeekdayTitle = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 50px;
  border-right: solid 3px lightgrey;
  height: 100%;
`;

// eslint-disable-next-line react/prop-types
const MainContent = ({ toDay }) => {
  return (
    <main>
      <Section toDay={toDay === "M"}>
        <WeekdayTitle>M</WeekdayTitle>
      </Section>
      <Section toDay={toDay === "T"}>
        <WeekdayTitle>T</WeekdayTitle>
      </Section>
      <Section toDay={toDay === "W"}>
        <WeekdayTitle>W</WeekdayTitle>
      </Section>
      <Section toDay={toDay === "T"}>
        <WeekdayTitle>T</WeekdayTitle>
      </Section>
      <Section toDay={toDay === "F"}>
        <WeekdayTitle>F</WeekdayTitle>
      </Section>
      <Section toDay={toDay === "SA"}>
        <WeekdayTitle>S</WeekdayTitle>
      </Section>
      <Section toDay={toDay === "SU"}>
        <WeekdayTitle>S</WeekdayTitle>
      </Section>
    </main>
  );
};

export default MainContent;
