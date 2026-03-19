import { useState } from "react";
import Bestcomp from "./components/Bestcomp";


function App() {

  const [data, setData] = useState({
    id: 101,
    name1: "Aashish",
    age: 21
  })
  return (
    <div>
      <Bestcomp cartdata={data} changeInfo={setData} />
    </div>
  );
}

export default App;
