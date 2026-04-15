import Sidebar from "../layout/Sidebar";
import { useUsers } from "../hooks/useUsers";

const Users = () => {
  const { data, loading, error } = useUsers();

  return (
    <div className="app">
      <Sidebar />

      <div className="main">
        <h1>Users</h1>

        {loading && <p>Loading...</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}

        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
            </tr>
          </thead>

          <tbody>
            {data.map((user) => (
              <tr key={user.id}>
                <td>{user.firstName} {user.lastName}</td>
                <td>{user.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Users;