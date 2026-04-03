export default function ProjectCard({ project, onDelete }) {
  return (
   
<tr>
      <td>{project.name}</td>
      <td>{project.description}</td>
      <td>
        <button onClick={onDelete} className="projectcard-btn">Delete</button>
      </td>
    </tr>
  
    
  );
}