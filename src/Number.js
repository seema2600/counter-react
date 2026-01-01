import { useState } from "react";

function Number() {

  var [number, setNumber] = useState(0);

  function generateNumber() {
    setNumber(number + 1);
  }

  return (
    <div>
      <h1>{number}</h1>
      <button onClick={generateNumber}>randomNumber</button>
    </div>
  );
}

export default Number;
