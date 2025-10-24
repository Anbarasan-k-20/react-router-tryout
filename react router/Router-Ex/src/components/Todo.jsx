import { useState } from "react";

const Todo = () => {
  let [liValue, setLiValue] = useState("");
  let [taskList, setTaskList] = useState([]);
  // console.log(value);

  let showList = () => {
    if (liValue == "") return;
    console.log(liValue);
    setTaskList([...taskList, liValue]);
    setLiValue("");
  };

  return (
    <>
      <div className="todo-wrapper container d-flex justify-content-center align-items-center flex-column">
        <label className="text-center my-4">TODO APP</label>
        <input
          className="form-control my-3"
          onChange={(e) => setLiValue(e.target.value)}
          value={liValue}
          placeholder="Enter Your Tasks Here"
          type="text"
        />
        <button className="my-2 btn btn-outline-dark" onClick={showList}>
          Add To Task
        </button>
        <ul>
          <li>hello</li>
          {taskList.map((li, ind) => (
            <li key={ind}>{li}</li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default Todo;
