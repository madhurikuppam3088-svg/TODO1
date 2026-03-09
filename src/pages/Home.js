import React, { useState, useEffect } from "react";
import AddTodo from "../components/AddTodo";
import TodoList from "../components/TodoList";

function Home() {

  const [todos, setTodos] = useState([]);

  useEffect(() => {
    console.log("Todo list updated");
  }, [todos]);

  const addTodo = (text) => {
    setTodos([...todos, text]);
  };

  const deleteTodo = (index) => {

    const newTodos = todos.filter((todo, i) => i !== index);

    setTodos(newTodos);
  };

  return (
    <div>

      <h1>Todo List</h1>

      <AddTodo addTodo={addTodo} />

      <TodoList todos={todos} deleteTodo={deleteTodo} />

    </div>
  );
}

export default Home;