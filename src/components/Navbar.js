import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h2>Todo App</h2>

      <Link to="/">Home</Link> | 
      <Link to="/about">About</Link>
    </nav>
  );
}

export default Navbar;