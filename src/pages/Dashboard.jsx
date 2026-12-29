
function Dashboard() {
  return (
    <div className="container">
      <h1>Employee Management Dashboard</h1>
      <p>Welcome to Employee Management System</p>

      <div className="dashboard-cards">
        <div className="summary-card">
          <h2>120</h2>
          <p>Total Employees</p>
        </div>

        <div className="summary-card">
          <h2>15</h2>
          <p>Total Projects</p>
        </div>

        <div className="summary-card">
          <h2>8</h2>
          <p>Total Departments</p>
        </div>
      </div>

      <div className="welcome">
        <h2>Welcome to Employee Portal!</h2>
        <p>Manage employees and projects easily.</p>
      </div>
    </div>
  );
}

export default Dashboard;
