import Alert from "./Components/Alert";
import ListGroup from "./Components/ListGroup";

function App() {
  let items = ["New york", "Delhi", "Kochi", "calicut"];
  const handleSelectItem = (item: string) => {
    console.log(item);
  };
  let heading = "Cities";

  return (
    <>
      <div>
        <ListGroup
          items={items}
          heading={heading}
          onSelectItem={handleSelectItem}
        />
      </div>
      <div className="alert alert-primary">
        <Alert>Hello World</Alert>
      </div>
    </>
  );
}

export default App;
