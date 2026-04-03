// export default function LogsTable({ logs }) {
//   return (
//     <table border="1" cellPadding="5" cellSpacing="0" style={{ marginTop: "10px" }}>
//       <thead>
//         <tr>
//           <th>User</th>
//           <th>Action</th>
//           <th>Time</th>
//         </tr>
//       </thead>
//       <tbody>
//         {logs.map((log) => (
//           <tr key={log._id}>
//             <td>{log.username}</td>
//             <td>{log.action}</td>
//             <td>{new Date(log.createdAt).toLocaleString()}</td>
//           </tr>
//         ))}
//       </tbody>
//     </table>
//   );
// }