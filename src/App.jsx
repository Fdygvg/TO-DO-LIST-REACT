import React from "react";
import { useState, useEffect } from "react";
import "./App.css";
import { FaCheck, FaTrash } from "react-icons/fa";

const App = () => {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");

  useEffect(() => {
    const savedTodos = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key.startsWith("newTask")) {
        savedTodos.push({
          key,
          text: localStorage.getItem(key),
          completed: false,
        });
      }
    }
    setTodos(savedTodos);
  }, []);

  const addToDo = () => {
    if (newTodo.trim() === "") return;
    let i = 0;
    while (localStorage.getItem(`newTask${i}`) !== null) {
      i++;
    }
    const key = `newTask${i}`;

    localStorage.setItem(key, newTodo);

    const newTask = { key, text: newTodo, completed: false };

    setTodos([...todos, newTask]);

    setNewTodo("");
  };

  const toggleComplete = (key) => {
    setTodos(
      todos.map((task) => 
        task.key === key ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (key) => {
    setTodos(
      todos.filter((task) => 
        task.key !== key
      )
    );
    localStorage.removeItem(key);
  };
  return (
    <div className="container">
      <h1>My TO-DO List</h1>
      <div className="add-task-container">
        <input
          className="inputBox"
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Enter Task"
        />
        <button onClick={addToDo}>Add</button>
      </div>
      <div className="task-container">
        {todos.map((task) => (
          <div key={task.key} className="task">
            <li
              style={{
                textDecoration: task.completed ? "line-through" : "none",
                color: task.completed ? "red" : "black",
              }}
            >
              {task.text}
            </li>
            <button
              onClick={() => toggleComplete(task.key)}
              style={{
                color: "white",
                background: "green",
              }}
            >
              <FaCheck />
            </button>
            <button
              onClick={() => deleteTask(task.key)}
              style={{
                color: "white",
                background: "red",
              }}
            >
              <FaTrash />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
