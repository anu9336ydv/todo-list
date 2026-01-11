import { useState } from "react";
import "./App.css";
function App() {
  let [todolist, setTodolist] = useState([]);
  let saveToDoList = (event) => {
    let toname = event.target.toname.value;
    if (!todolist.includes(toname)) {
      let finalDolist = [...todolist, toname];
      setTodolist(finalDolist);
    } else {
      alert("todo already exist...");
    }
    event.preventDefault();
    
  };
  let list = todolist.map((value, index) => {
    return (
      <ToDoListItems
        value={value}
        key={index}
        indexNumber={index}
        todolist={todolist}
        setTodolist={setTodolist}
      />
    );
  });
  return (
    <div className="container">
      <div className="todo-app">
        <h1>ToDo</h1>
        <form onSubmit={saveToDoList}>
          <input type="text" name="toname" />
          <button>Save</button>
        </form>
      </div>
      <div className="outerDiv">
        <ul>{list}</ul>
      </div>
    </div>
  );
}

export default App;

function ToDoListItems({ value, indexNumber, todolist, setTodolist }) {
  let deleteRow = () => {
    let finalData = todolist.filter((v, i) => i != indexNumber);
    setTodolist(finalData);
  };

  let editRow = () => {
    let newValue = prompt("Enter new todo", value);
    if (newValue && !todolist.includes(newValue)) {
      let finalData = todolist.map((v, i) =>
        i === indexNumber ? newValue : v
      );
      setTodolist(finalData);
    } else {
      alert("Todo already exists or invalid!");
    }
  };

  return (
    <li>
      {indexNumber + 1}. {value}
      <span onClick={deleteRow}>&times;</span>
      <button onClick={editRow}>Edit</button>
    </li>
  );
}
