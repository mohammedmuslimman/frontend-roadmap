const List = () => {
  const people = [
    {
      id: 1,
      strings: "Creola Katherine Johnson: mathematician",
    },
    {
      id: 2,
      strings: "Mario José Molina-Pasquel Henríquez: chemist",
    },
    {
      id: 3,
      strings: "Mohammad Abdus Salam: physicist",
    },
    {
      id: 4,
      strings: "Percy Lavon Julian: chemist",
    },
    {
      id: 5,
      strings: "Eric Rothman: physicist",
    },
  ];
  const listItems = people.map((person) => (
    <li key={person.id}>{person.strings}</li>
  ));
  return <ul>{listItems}</ul>;
};

export default List;
