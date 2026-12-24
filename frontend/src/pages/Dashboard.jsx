import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getDashboardStats } from '../services/dashboard.service';
import { getComplaints } from '../services/complaint.service';
import StatusBadge from '../components/StatusBadge';

function Dashboard() {
  const [stats, setStats] = useState({
    totalComplaints: 0,
    pendingComplaints: 0,
    inProgressComplaints: 0,
    resolvedComplaints: 0,
  });
  const [recentComplaints, setRecentComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadDashboard = async () => {
    try {
      setLoading(true);
      setError('');
      const [statsData, complaintsData] = await Promise.all([
        getDashboardStats(),
        getComplaints(),
      ]);
      setStats(statsData);
      setRecentComplaints(complaintsData.slice(0, 5));
    } catch (err) {
      setError(err.message || 'Unable to load dashboard data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const statCards = [
    {
      label: 'Total Complaints',
      value: stats.totalComplaints,
      accent: 'stat-total',
      description: 'All complaints logged in system',
    },
    {
      label: 'Pending Complaints',
      value: stats.pendingComplaints,
      accent: 'stat-pending',
      description: 'Awaiting review and action',
    },
    {
      label: 'In-Progress Complaints',
      value: stats.inProgressComplaints,
      accent: 'stat-progress',
      description: 'Currently being addressed',
    },
    {
      label: 'Resolved Complaints',
      value: stats.resolvedComplaints,
      accent: 'stat-resolved',
      description: 'Successfully closed issues',
    },
  ];

  const total = stats.totalComplaints || 0;
  const resolutionRate =
    total > 0 ? Math.round((stats.resolvedComplaints / total) * 100) : 0;

  return (
    <section className="page-section">
      <div className="page-header">
        <div>
          <h1>Complaint Overview Dashboard</h1>
          <p className="page-subtitle">
            Monitor campus facility issues and track resolution progress in
            real time.
          </p>
        </div>
        <div className="header-actions">
          <button
            type="button"
            className="btn btn-outline"
            onClick={loadDashboard}
            disabled={loading}
          >
            {loading ? 'Refreshing...' : 'Refresh'}
          </button>
          <Link to="/submit" className="btn btn-primary">
            + Submit Complaint
          </Link>
        </div>
      </div>

      {error && (
        <div className="alert alert-error" role="alert">
          {error}
        </div>
      )}

      {loading ? (
        <div className="card loading-state">Loading dashboard statistics...</div>
      ) : (
        <>
          <div className="stats-grid">
            {statCards.map((card) => (
              <div key={card.label} className={`card stat-card ${card.accent}`}>
                <span className="stat-label">{card.label}</span>
                <strong className="stat-value">{card.value}</strong>
                <span className="stat-desc">{card.description}</span>
              </div>
            ))}
          </div>

          <div className="card progress-card">
            <div className="progress-header">
              <div>
                <h2>Resolution Rate</h2>
                <p className="page-subtitle">
                  {stats.resolvedComplaints} of {total} complaints resolved
                </p>
              </div>
              <span className="progress-percent">{resolutionRate}%</span>
            </div>
            <div className="progress-track" aria-hidden="true">
              <div
                className="progress-fill"
                style={{ width: `${resolutionRate}%` }}
              />
            </div>
          </div>

          <div className="card recent-card">
            <div className="recent-header">
              <h2>Recent Complaints</h2>
              <Link to="/complaints" className="text-link">
                View All Complaints →
              </Link>
            </div>

            {recentComplaints.length === 0 ? (
              <p className="muted-text">
                No complaints have been submitted yet.{' '}
                <Link to="/submit" className="text-link">
                  Submit the first complaint
                </Link>
                .
              </p>
            ) : (
              <div className="table-responsive">
                <table className="complaints-table">
                  <thead>
                    <tr>
                      <th>Student</th>
                      <th>Roll Number</th>
                      <th>Category</th>
                      <th>Location</th>
                      <th>Status</th>
                      <th>Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentComplaints.map((item) => (
                      <tr key={item._id}>
                        <td>{item.studentName}</td>
                        <td>
                          <span className="roll-chip">{item.rollNumber}</span>
                        </td>
                        <td>{item.category}</td>
                        <td>{item.location}</td>
                        <td>
                          <StatusBadge status={item.status} />
                        </td>
                        <td>
                          <Link
                            to={`/complaints/${item._id}`}
                            className="btn btn-sm btn-outline"
                          >
                            View
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </section>
  );
}

export default Dashboard;
