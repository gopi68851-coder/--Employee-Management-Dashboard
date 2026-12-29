
function Employees() {
  const employees = [
    { id: 101, name: "Arun", department: "IT", role: "Developer" },
    { id: 102, name: "Priya", department: "HR", role: "Manager" },
    { id: 103, name: "Kumar", department: "Finance", role: "Accountant" },
    { id: 104, name: "Divya", department: "IT", role: "Designer" },
    { id: 105, name: "Rahul", department: "Marketing", role: "Executive" },
    { id: 106, name: "Kavya", department: "Sales", role: "Team Leader" }
  ];

  return (
    <div className="container">
      <h1>Employee List</h1>
      <p>Employee details and information</p>

      <table>
        <thead>
          <tr>
            <th>Employee ID</th>
            <th>Name</th>
            <th>Department</th>
            <th>Role</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id}>
              <td>{employee.id}</td>
              <td>{employee.name}</td>
              <td>{employee.department}</td>
              <td>{employee.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Employees;
