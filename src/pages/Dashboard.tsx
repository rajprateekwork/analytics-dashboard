import Sidebar from "../layout/Sidebar";
import UserChart from "../components/charts/UserChart";

const Dashboard = () => {
  return (
    <div className="app">
      <Sidebar />

      <div className="main">
        <h1>Overview</h1>

        <div className="cards">
          <div className="card">Users: 1200</div>
          <div className="card">Revenue: €10k</div>
          <div className="card">Active: 300</div>
        </div>

        <div className="card">
          <UserChart />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;