function ListGroup() {
  let items = ["New york", "Delhi", "Kochi", "calicut"];
  items = [];

//   if (items.length === 0) {
//     return (
//       <>
//         <h1>List</h1>
//         <h3>List Is Empty</h3>
//       </>
//     );
//   }

  return (
    <>
      <h1>List</h1>
      {items.length === 0 ? <p>No items Found</p> : null}
      <ul className="list-group">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </>
  );
}
export default ListGroup;
