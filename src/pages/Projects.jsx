
import ProjectCard from "../components/ProjectCard";

function Projects() {
  const projects = [
    {
      name: "Employee Management",
      description: "Manage employee information and records.",
      technology: "React JS",
      status: "Completed"
    },
    {
      name: "Online Shopping",
      description: "Develop an online shopping application.",
      technology: "HTML, CSS, JavaScript",
      status: "In Progress"
    },
    {
      name: "Student Portal",
      description: "Manage student details and academic records.",
      technology: "React, Node.js",
      status: "Completed"
    },
    {
      name: "Hospital Management",
      description: "Manage hospital and patient information.",
      technology: "React, MySQL",
      status: "Pending"
    }
  ];

  return (
    <div className="container">
      <h1>Project List</h1>
      <p>All company projects</p>

      <div className="project-container">
        {projects.map((project, index) => (
          <ProjectCard
            key={index}
            name={project.name}
            description={project.description}
            technology={project.technology}
            status={project.status}
          />
        ))}
      </div>
    </div>
  );
}

export default Projects;
