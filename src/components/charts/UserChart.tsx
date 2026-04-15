import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Jan", users: 100 },
  { name: "Feb", users: 300 },
  { name: "Mar", users: 500 },
];

const UserChart = () => {
  return (
    <div style={{ width: "100%", height: 300 }}>
      <ResponsiveContainer>
        <LineChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Line dataKey="users" stroke="#635bff" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default UserChart;