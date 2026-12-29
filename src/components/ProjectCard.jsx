
function ProjectCard({ name, description, technology, status }) {
  return (
    <div className="project-card">
      <h2>{name}</h2>

      <p>{description}</p>

      <p>
        <strong>Technology:</strong> {technology}
      </p>

      <p>
        <strong>Status:</strong>
        <span className="status"> {status}</span>
      </p>
    </div>
  );
}

export default ProjectCard;
