import React, { useEffect, useState } from "react";

export default function Reports() {
  const [logs, setLogs] = useState([]);

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetch("http://localhost:5000/logs", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("📊 LOGS FROM API:", data); // ✅ DEBUG

        if (Array.isArray(data)) {
          setLogs(data);
        } else {
          console.error("Logs response is not an array:", data);
          setLogs([]);
        }
      })
      .catch((err) => {
        console.error("Error fetching logs:", err);
      });
  }, [token]);

 return (
  <div className="report-page">
    <h3>REPORTS</h3>

    {logs.length === 0 ? (
      <p>No logs found</p>
    ) : (
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Action</th>
            <th>Data</th>
            <th>Date & Time</th>
          </tr>
        </thead>

        <tbody>
          {logs.map((log) => (
            <tr key={log._id}>
              <td><b>{log.action}</b></td>

              <td>{JSON.stringify(log.data)}</td>

              <td>
                {new Date(log.createdAt).toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    )}
  </div>
);
}