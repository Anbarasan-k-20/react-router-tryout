import { useState } from "react";

const Todo = () => {
  let [liValue, setLiValue] = useState("");
  // console.log(value);

  let showList = () => {
    if (liValue == "") return;
    console.log(liValue);
    // setValue("");
  };

  return (
    <>
      <div className="container">
        <label>TODO APP</label>
        <input
          onChange={(e) => setLiValue(e.target.value)}
          value={liValue}
          placeholder="Enter Your Tasks Here"
          type="text"
        />
        <button onClick={showList}>Add To Task</button>
        <ul>
          {liValue.map((val) => (
            <li>{val}</li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default Todo;
