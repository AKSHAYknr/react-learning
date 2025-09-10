import { useState } from "react";
import Alert from "./Components/Alert";
import Button from "./Components/Button";
import ListGroup from "./Components/ListGroup";

function App() {
  let items = ["New york", "Delhi", "Kochi", "calicut"];
  const handleSelectItem = (item: string) => {
    console.log(item);
  };
  let heading = "Cities";
  const [alertVisible, setAlterVisibility] = useState(false)
  return (
    <>
      <div>
        <ListGroup
          items={items}
          heading={heading}
          onSelectItem={handleSelectItem}
        />
      </div>
      <div>
        {alertVisible && <Alert onClose={() => setAlterVisibility(false)}>Hello World</Alert>}
        <Button color = 'danger' onClick={() => setAlterVisibility(true)}>My Button</Button>
      </div>
    </>
  );
}

export default App;
