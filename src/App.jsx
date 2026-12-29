
import Navbar from "./components/Navbar";
import EmployeeCard from "./components/EmployeeCard";
import ProjectCard from "./components/ProjectCard";
import "./App.css";

function App() {
  const employees = [
    { id: "E101", name: "Arun", department: "IT", role: "Developer" },
    { id: "E102", name: "Priya", department: "HR", role: "Manager" },
    { id: "E103", name: "Kumar", department: "Testing", role: "Tester" },
    { id: "E104", name: "Divya", department: "Finance", role: "Accountant" }
  ];

  const projects = [
    { name: "Employee Management", description: "Manage employee details", technology: "React JS", status: "Completed" },
    { name: "Online Shopping", description: "Shopping website", technology: "HTML, CSS, React", status: "Ongoing" },
    { name: "Hospital Management", description: "Hospital records", technology: "Java, MySQL", status: "Completed" },
    { name: "Student Portal", description: "Student information", technology: "React, Node JS", status: "Pending" }
  ];

  return (
    <>
      <Navbar />

      <div className="container">
        <h2 id="employees">Employee Details</h2>

        <div className="card-container">
          {employees.map((employee) => (
            <EmployeeCard
              key={employee.id}
              id={employee.id}
              name={employee.name}
              department={employee.department}
              role={employee.role}
            />
          ))}
        </div>

        <h2 id="projects">Project Details</h2>

        <div className="card-container">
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
    </>
  );
}

export default App;
