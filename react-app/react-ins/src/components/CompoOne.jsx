import React, { useState } from "react";
import PropsHandle from "./PropsHandle";
const Compo = () => {
  let propData = {
    name: "Name",
    age: 10,
  };
  let [count, setCount] = useState(0);
  const change = () => {
    setCount((count += 1));
  };
  const min = () => {
    setCount((count -= 1));
  };
  return (
    <>
      <div>Toggle Button</div>
      <p>Count{count}</p>
      <button onClick={change}>Increase</button>
      <button onClick={min}>Decrease</button>
      <PropsHandle PropsKey={propData} />
    </>
  );
};

export default Compo;
