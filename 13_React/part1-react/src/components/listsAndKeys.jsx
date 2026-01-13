const ListsAndKeys = () => {
  const names = [
    { id: 1, name: "mohammed" },
    { id: 2, name: "mahmoud" },
    { id: 3, name: "hamdy" },
  ];
  return (
    <>
      <ul>
        {names.map((item) => {
          return <li key={item.id}>{item.name}</li>;
        })}
      </ul>
    </>
  );
};

export default ListsAndKeys;
