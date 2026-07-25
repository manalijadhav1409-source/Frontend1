import { useState } from "react";

function ManageUsers() {
  const [users, setUsers] = useState([
    {
      id: 1,
      name: "Rahul Sharma",
      email: "rahul@gmail.com",
      role: "Customer",
      status: "Active",
    },
    {
      id: 2,
      name: "Priya Patil",
      email: "priya@gmail.com",
      role: "Customer",
      status: "Blocked",
    },
    {
      id: 3,
      name: "Admin",
      email: "admin@stayease.com",
      role: "Admin",
      status: "Active",
    },
  ]);

  const [search, setSearch] = useState("");

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase())
  );

  const toggleStatus = (id) => {
    setUsers(
      users.map((user) =>
        user.id === id
          ? {
              ...user,
              status: user.status === "Active" ? "Blocked" : "Active",
            }
          : user
      )
    );
  };

  const deleteUser = (id) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  return (
    <div className="container py-4">

      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">Manage Users</h2>

        <button className="btn btn-primary">
          + Add User
        </button>
      </div>

      <input
        className="form-control mb-3"
        placeholder="Search user by name or email..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="table-responsive shadow rounded">

        <table className="table table-hover align-middle mb-0">

          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th width="220">Action</th>
            </tr>
          </thead>

          <tbody>

            {filteredUsers.map((user) => (
              <tr key={user.id}>

                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>

                <td>
                  <span
                    className={`badge ${
                      user.status === "Active"
                        ? "bg-success"
                        : "bg-danger"
                    }`}
                  >
                    {user.status}
                  </span>
                </td>

                <td>

                  <button
                    className={`btn btn-sm me-2 ${
                      user.status === "Active"
                        ? "btn-warning"
                        : "btn-success"
                    }`}
                    onClick={() => toggleStatus(user.id)}
                  >
                    {user.status === "Active"
                      ? "Block"
                      : "Unblock"}
                  </button>

                  <button className="btn btn-info btn-sm me-2">
                    Edit
                  </button>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteUser(user.id)}
                  >
                    Delete
                  </button>

                </td>

              </tr>
            ))}

            {filteredUsers.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center py-4">
                  No Users Found
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default ManageUsers;