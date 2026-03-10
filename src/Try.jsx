import React, { useState } from "react";

const Try = () => {
  const [myTodos, setMyTodos] = useState([]);
  const [isCompleted, setIsCompleted] = useState(false);

  const style = {
    textDecorationLine: isCompleted ? "line-through" : "none",
  };

  const handleAddList = () => {
    const newList = document.getElementById("inputField").value;
    document.getElementById("inputField").value = "";
    setMyTodos((m) => [...myTodos, newList]);
  };
  const handleRemoveElement = (index) => {
    setMyTodos(myTodos.filter((element, i) => i !== index));
  };

  return (
    <div className="todoz">
      <h1>MY TODO LIST</h1>
      <div className="todozDiv">
        <input type="text" id="inputField" placeholder="Enter your to-do" />
        <button onClick={handleAddList}>Add</button>
      </div>

      <div className="maxTodoDiv">
        {myTodos.map((todo, index) => (
          <div className="todoDiv">
            <div className="todoDivP">
              <input
                type="checkbox"
                name=""
                id="check"
                onChange={() => setIsCompleted(!isCompleted)}
              />
              <p style={style}>{todo}</p>
            </div>

            <button onClick={() => handleRemoveElement(index)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Try;
