
import "./Payrolls.css";
import { Link } from "react-router-dom";
import Sidebar from "../../components/sidebar/Sidebar";
import Topbar from "../../components/topbar/Topbar";
import {
  DollarSign,
  CheckCircle2,
  Clock3,
  Users,
  Download,
} from "lucide-react";

function Payrolls() {
  const payrolls = [
    { id: "PAY-2026-001", name: "John Anderson", department: "Engineering", position: "Senior Developer", salary: "$6,500", date: "Dec 01, 2026", status: "Paid" },
    { id: "PAY-2026-002", name: "Sarah Williams", department: "Human Resources", position: "HR Manager", salary: "$5,800", date: "Dec 01, 2026", status: "Paid" },
    { id: "PAY-2026-003", name: "Michael Brown", department: "Finance", position: "Accountant", salary: "$4,200", date: "Dec 01, 2026", status: "Pending" },
    { id: "PAY-2026-004", name: "Emily Davis", department: "Marketing", position: "Marketing Specialist", salary: "$4,600", date: "Dec 01, 2026", status: "Paid" },
    { id: "PAY-2026-005", name: "David Wilson", department: "Sales", position: "Sales Manager", salary: "$5,200", date: "Dec 01, 2026", status: "Processing" },
    { id: "PAY-2026-006", name: "Sophia Miller", department: "Operations", position: "Operations Analyst", salary: "$4,400", date: "Dec 01, 2026", status: "Paid" },
  ];

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="payroll-main">
        <Topbar
          title="Payroll Management"
          subtitle="Manage employee salaries and payments"
        />

        <section className="payroll-content">
          <div className="payroll-heading">
            <div>
              <h1>Payroll</h1>
              <p>View and manage all employee payroll records.</p>
            </div>

            <Link to="/payrolls/new" className="payroll-primary-btn">
              + Create Payroll
            </Link>
          </div>

          <div className="payroll-stats">
            <div className="payroll-stat-card">
              <div className="payroll-stat-icon blue">
                <DollarSign size={21} />
              </div>
              <div>
                <span>Total Payroll</span>
                <h2>$184,500</h2>
                <small>December 2026</small>
              </div>
            </div>

            <div className="payroll-stat-card">
              <div className="payroll-stat-icon green">
                <CheckCircle2 size={21} />
              </div>
              <div>
                <span>Paid Payrolls</span>
                <h2>$142,300</h2>
                <small>77% of total</small>
              </div>
            </div>

            <div className="payroll-stat-card">
              <div className="payroll-stat-icon orange">
                <Clock3 size={21} />
              </div>
              <div>
                <span>Pending Payments</span>
                <h2>$32,200</h2>
                <small>Awaiting payment</small>
              </div>
            </div>

            <div className="payroll-stat-card">
              <div className="payroll-stat-icon purple">
                <Users size={21} />
              </div>
              <div>
                <span>Employees</span>
                <h2>248</h2>
                <small>Active employees</small>
              </div>
            </div>
          </div>

          <div className="payroll-table-panel">
            <div className="payroll-table-header">
              <div>
                <h2>Payroll Records</h2>
                <p>Recent employee salary payments</p>
              </div>

              <button className="payroll-export-btn">
                <Download size={16} />
                Export
              </button>
            </div>

            <div className="payroll-filters">
              <input type="text" placeholder="Search employee or payroll ID..." />
              <select defaultValue="all">
                <option value="all">All Departments</option>
                <option>Engineering</option>
                <option>Human Resources</option>
                <option>Finance</option>
                <option>Marketing</option>
                <option>Sales</option>
              </select>
              <select defaultValue="all">
                <option value="all">All Statuses</option>
                <option>Paid</option>
                <option>Pending</option>
                <option>Processing</option>
              </select>
            </div>

            <div className="payroll-table-wrapper">
              <table className="payroll-table">
                <thead>
                  <tr>
                    <th>Payroll ID</th>
                    <th>Employee</th>
                    <th>Department</th>
                    <th>Salary</th>
                    <th>Payment Date</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {payrolls.map((payroll) => (
                    <tr key={payroll.id}>
                      <td className="payroll-id">{payroll.id}</td>
                      <td>
                        <div className="payroll-employee">
                          <div className="payroll-employee-avatar">
                            {payroll.name.split(" ").map(n => n[0]).join("")}
                          </div>
                          <div>
                            <strong>{payroll.name}</strong>
                            <span>{payroll.position}</span>
                          </div>
                        </div>
                      </td>
                      <td>{payroll.department}</td>
                      <td className="payroll-salary">{payroll.salary}</td>
                      <td>{payroll.date}</td>
                      <td>
                        <span className={`payroll-status ${payroll.status.toLowerCase()}`}>
                          {payroll.status}
                        </span>
                      </td>
                      <td>
                        <Link
                          to={`/payrolls/${payroll.id}`}
                          className="payroll-view-btn"
                        >
                          View
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="payroll-pagination">
              <span>Showing 1–6 of 248 payroll records</span>
              <div>
                <button disabled>Previous</button>
                <button className="selected">1</button>
                <button>2</button>
                <button>3</button>
                <button>Next</button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Payrolls;
