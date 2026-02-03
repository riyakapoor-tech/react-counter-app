import { useState } from "react";
function OnClick() {
  const [onClickAdd, setOnClickAdd] = useState(0);
  return (
    <div className="box">
      <h1> current click value={onClickAdd}</h1>
      <button onClick={() => setOnClickAdd((onClickAdd) => onClickAdd + 1)}>
        Add
      </button>
      <button onClick={() => setOnClickAdd((onClickAdd) => onClickAdd - 1)}>
        substract
      </button>
      <button onClick={() => setOnClickAdd(0)}>reset</button>
    </div>
  );
}
export default OnClick;
