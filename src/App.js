import React, { useState, useEffect } from "react";
import "./style.css";

export default function App() {
  const [string, setString] = useState("");
  const [todo, setTodo] = useState([]);
  const [effect, setEffect] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    setEffect(string);
  }, [string]);

  const handleSubmit = () => {
    if (string.trim() === "") return;

    if (editIndex !== null) {
      // Edit
      let newTodo = [...todo];
      newTodo[editIndex] = string;
      setTodo(newTodo);
      setEditIndex(null);
    } else {
      // Add
      setTodo([...todo, string]);
    }

    setString("");
  };

  const handleDelete = (index) => {
    let newTodo = todo.filter((_, i) => i !== index);
    setTodo(newTodo);
  };

  const handleEdit = (index) => {
    setString(todo[index]);
    setEditIndex(index);
  };

  return (
    <div>
      <h1>TODO</h1>

      <p>{effect}</p>

      <input
        type="text"
        value={string}
        onChange={(e) => setString(e.target.value)}
      />

      <button onClick={handleSubmit}>
        {editIndex !== null ? "Update" : "Submit"}
      </button>

      <h3>My List</h3>

      {todo.map((value, index) => (
        <div key={index}>
          <span>
            {index + 1}. {value}
          </span>

          <button onClick={() => handleEdit(index)}>
            Edit
          </button>

          <button onClick={() => handleDelete(index)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}


