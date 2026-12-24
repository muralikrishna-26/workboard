import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h2>WorkBoard</h2>

      <div>
        <Link to="/">Dashboard</Link>
        <Link to="/tasks">Tasks</Link>
        <Link to="/add-task">Add Task</Link>
        <Link to="/completed">Completed</Link>
        <Link to="/about">About</Link>
      </div>
    </nav>
  );
}

export default Navbar;
