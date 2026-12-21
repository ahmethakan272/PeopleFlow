import { useEffect, useMemo, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

import "./EmployeeReports.css";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import { Link } from "react-router-dom";
import { Download } from "lucide-react";
import api from "../../api/axios";

const COLORS = ["#10B981", "#F59E0B", "#94A3B8"];

const getArray = (data) => {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.content)) return data.content;
  return [];
};

const formatDate = (date) => {
  if (!date) return "-";

  return new Date(`${date}`.slice(0, 10)).toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
};

const getStatusLabel = (status) => {
  const labels = {
    ACTIVE: "Active",
    ON_LEAVE: "On Leave",
    INACTIVE: "Inactive",
    TERMINATED: "Inactive",
  };

  return labels[status] || status || "Unknown";
};

function EmployeeReports() {
  const currentYear = new Date().getFullYear();

  const [selectedYear, setSelectedYear] = useState(String(currentYear));
  const [selectedDepartment, setSelectedDepartment] = useState("all");

  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEmployeeReports = async () => {
      setLoading(true);
      setError("");

      const results = await Promise.allSettled([
        api.get("/employees"),
        api.get("/departments"),
      ]);

      const [employeeResult, departmentResult] = results;
      let failedCount = 0;

      if (employeeResult.status === "fulfilled") {
        setEmployees(getArray(employeeResult.value.data));
      } else {
        failedCount++;
      }

      if (departmentResult.status === "fulfilled") {
        setDepartments(getArray(departmentResult.value.data));
      } else {
        failedCount++;
      }

      if (failedCount === 2) {
        setError(
          "Employee reports could not be loaded. Please check your connection and permissions."
        );
      } else if (failedCount > 0) {
        setError("Some report data could not be loaded.");
      }

      setLoading(false);
    };

    fetchEmployeeReports();
  }, []);

  const getDepartmentName = (employee) => {
    if (employee.departmentName) return employee.departmentName;

    const department = departments.find(
      (item) => Number(item.id) === Number(employee.departmentId)
    );

    return department?.name || "Unassigned";
  };

  const activeEmployees = employees.filter(
    (employee) => employee.status === "ACTIVE"
  );

  const onLeaveEmployees = employees.filter(
    (employee) => employee.status === "ON_LEAVE"
  );

  const inactiveEmployees = employees.filter(
    (employee) =>
      employee.status === "INACTIVE" ||
      employee.status === "TERMINATED"
  );

  const newHires = employees.filter((employee) => {
    if (!employee.hireDate) return false;

    return (
      new Date(`${employee.hireDate}`.slice(0, 10) + "T00:00:00").getFullYear() ===
      Number(selectedYear)
    );
  });

  const averageTenure = employees.length
    ? employees.reduce((total, employee) => {
        if (!employee.hireDate) return total;

        const hireDate = new Date(
          `${employee.hireDate}`.slice(0, 10) + "T00:00:00"
        );

        const endDate = employee.terminationDate
          ? new Date(
              `${employee.terminationDate}`.slice(0, 10) + "T00:00:00"
            )
          : new Date();

        const years =
          (endDate - hireDate) / (1000 * 60 * 60 * 24 * 365.25);

        return total + Math.max(0, years);
      }, 0) / employees.filter((employee) => employee.hireDate).length
    : 0;

  const departmentData = departments
    .map((department) => ({
      department: department.name,
      employees: employees.filter(
        (employee) =>
          Number(employee.departmentId) === Number(department.id)
      ).length,
    }))
    .filter((department) => department.employees > 0);

  const statusData = [
    { name: "Active", value: activeEmployees.length },
    { name: "On Leave", value: onLeaveEmployees.length },
    { name: "Inactive", value: inactiveEmployees.length },
  ];

  const filteredEmployees = useMemo(() => {
    return employees
      .filter((employee) => {
        if (!employee.hireDate) return false;

        const hireYear = new Date(
          `${employee.hireDate}`.slice(0, 10) + "T00:00:00"
        ).getFullYear();

        return hireYear === Number(selectedYear);
      })
      .filter((employee) => {
        if (selectedDepartment === "all") return true;

        return (
          Number(employee.departmentId) === Number(selectedDepartment)
        );
      })
      .sort(
        (a, b) =>
          new Date(b.hireDate) - new Date(a.hireDate)
      );
  }, [employees, selectedYear, selectedDepartment]);

  const exportReport = () => {
    const headers = [
      "Employee Number",
      "Employee Name",
      "Department",
      "Position",
      "Hire Date",
      "Status",
    ];

    const rows = filteredEmployees.map((employee) => [
      employee.employeeNumber || employee.id,
      `${employee.firstName || ""} ${employee.lastName || ""}`.trim(),
      getDepartmentName(employee),
      employee.position || "-",
      employee.hireDate || "-",
      getStatusLabel(employee.status),
    ]);

    const csvContent = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `PeopleFlow-Employee-Reports-${selectedYear}.csv`;
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="employee-reports-main">
        <Topbar
          title="Employee Reports"
          subtitle="Workforce statistics and employee analytics"
        />

        <div className="employee-reports-content">
          <Link to="/reports" className="report-back-button">
            ← Back to Reports
          </Link>

          <div className="employee-report-heading">
            <div>
              <h1>Employee Reports</h1>
              <p>
                Explore workforce distribution, employee status and hiring information.
              </p>
            </div>

            <div className="employee-report-actions">
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
              >
                {[currentYear, currentYear - 1, currentYear - 2].map(
                  (year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  )
                )}
              </select>

              <button
                className="employee-export-button"
                onClick={exportReport}
                disabled={loading}
              >
                <Download size={16} />
                Export Report
              </button>
            </div>
          </div>

          {error && <p className="employee-report-error">{error}</p>}

          <section className="employee-report-stats">
            <div className="employee-report-stat">
              <span>Total Employees</span>
              <h2>{loading ? "..." : employees.length}</h2>
              <small>Across all departments</small>
            </div>

            <div className="employee-report-stat">
              <span>Active Employees</span>
              <h2>{loading ? "..." : activeEmployees.length}</h2>
              <small className="stat-green">
                {employees.length
                  ? `${(
                      (activeEmployees.length / employees.length) *
                      100
                    ).toFixed(1)}% of workforce`
                  : "0% of workforce"}
              </small>
            </div>

            <div className="employee-report-stat">
              <span>New Hires</span>
              <h2>{loading ? "..." : newHires.length}</h2>
              <small>During {selectedYear}</small>
            </div>

            <div className="employee-report-stat">
              <span>Average Tenure</span>
              <h2>{loading ? "..." : `${averageTenure.toFixed(1)} Years`}</h2>
              <small>Company-wide average</small>
            </div>
          </section>

          <section className="employee-report-charts">
            <div className="employee-report-panel">
              <div className="employee-panel-heading">
                <h3>Employees by Department</h3>
                <p>Current employee distribution across departments</p>
              </div>

              <div className="employee-report-chart">
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={departmentData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="department" tick={{ fontSize: 10 }} />
                    <YAxis allowDecimals={false} />
                    <Tooltip />
                    <Bar
                      dataKey="employees"
                      fill="#2563EB"
                      radius={[6, 6, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="employee-report-panel">
              <div className="employee-panel-heading">
                <h3>Employee Status Distribution</h3>
                <p>Current employment status overview</p>
              </div>

              <div className="employee-report-chart">
                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <Pie
                      data={statusData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={90}
                      label
                    >
                      {statusData.map((entry, index) => (
                        <Cell key={entry.name} fill={COLORS[index]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </section>

          <section className="employee-report-panel employee-table-panel">
            <div className="employee-panel-heading">
              <div>
                <h3>Employee Report Details</h3>
                <p>Employees hired during {selectedYear}</p>
              </div>

              <div className="employee-table-actions">
                <select
                  value={selectedDepartment}
                  onChange={(e) => setSelectedDepartment(e.target.value)}
                >
                  <option value="all">All Departments</option>
                  {departments.map((department) => (
                    <option key={department.id} value={department.id}>
                      {department.name}
                    </option>
                  ))}
                </select>

                <Link to="/employees" className="employee-view-all-button">
                  View All
                </Link>
              </div>
            </div>

            <div className="employee-report-table-wrapper">
              <table className="employee-report-table">
                <thead>
                  <tr>
                    <th>Employee ID</th>
                    <th>Employee Name</th>
                    <th>Department</th>
                    <th>Position</th>
                    <th>Hire Date</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="6">Loading employees...</td>
                    </tr>
                  ) : filteredEmployees.length === 0 ? (
                    <tr>
                      <td colSpan="6">No employees found for this year.</td>
                    </tr>
                  ) : (
                    filteredEmployees.map((employee) => (
                      <tr key={employee.id}>
                        <td>{employee.employeeNumber || employee.id}</td>
                        <td className="employee-name-cell">
                          {employee.firstName} {employee.lastName}
                        </td>
                        <td>{getDepartmentName(employee)}</td>
                        <td>{employee.position || "-"}</td>
                        <td>{formatDate(employee.hireDate)}</td>
                        <td>
                          <span
                            className={`employee-status ${getStatusLabel(
                              employee.status
                            )
                              .toLowerCase()
                              .replace(" ", "-")}`}
                          >
                            {getStatusLabel(employee.status)}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default EmployeeReports;