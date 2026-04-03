import React, { useEffect, useState } from "react";

export default function Users() {
  const [users, setUsers] = useState([]);

useEffect(() => {
  const token = localStorage.getItem("token");

  fetch("http://localhost:5000/users", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
    .then((res) => res.json())
    .then((data) => setUsers(data))
    .catch((err) => console.error(err));
}, []);
 return (
  <div className="user-list">
    <h3>USERS</h3>

    {users.length === 0 ? (
      <p>No users found</p>
    ) : (
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>#</th>
            <th>Username</th>
          </tr>
        </thead>

        <tbody>
          {users.map((u, index) => (
            <tr key={u.id}>
              <td>{index + 1}</td>
              <td>{u.username}</td>
            </tr>
          ))}
        </tbody>
      </table>
    )}
  </div>
);
}