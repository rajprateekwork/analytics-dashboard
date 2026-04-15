import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <h2>Analytics</h2>

      <Link to="/">Overview</Link>
      <Link to="/users">Users</Link>
    </div>
  );
};

export default Sidebar;