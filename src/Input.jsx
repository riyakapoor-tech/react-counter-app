import { useState } from "react";
import Output from "./Output";
function Input() {
  const [userInput, setUserInput] = useState(null);
  const [currentValue, setCurrentValue] = useState(0);

  function updateFunction(e) {
    e.preventDefault();

    setCurrentValue(Number(userInput));
  }

  return (
    <div>
      <form onSubmit={updateFunction}>
        <input
          type="text"
          onChange={(e) => setUserInput(e.target.value)}
        ></input>
        <label>input ur desired time</label>
        <button>add</button>
      </form>
      <div className="counter-buttons">
        <button onClick={() => setCurrentValue(currentValue + 1)}>add</button>
        <button onClick={() => setCurrentValue(currentValue - 1)}>
          subtract
        </button>
      </div>
      <Output currentValue={currentValue}></Output>
    </div>
  );
}
export default Input;
