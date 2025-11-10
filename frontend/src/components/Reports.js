import React, { useState } from 'react';
import './Reports.css';

function Reports({ visitors }) {
  const [reportType, setReportType] = useState('host');
  const [selectedHost, setSelectedHost] = useState(null);

  // Get unique hosts (people who visited)
  const getHosts = () => {
    const hosts = {};
    visitors.forEach(v => {
      if (!hosts[v.name]) {
        hosts[v.name] = {
          name: v.name,
          company: v.company,
          visits: 0,
          lastVisit: v.date,
          purpose: v.purpose
        };
      }
      hosts[v.name].visits += 1;
      if (new Date(v.date) > new Date(hosts[v.name].lastVisit)) {
        hosts[v.name].lastVisit = v.date;
      }
    });
    return Object.values(hosts).sort((a, b) => b.visits - a.visits);
  };

  // Get company statistics
  const getCompanyStats = () => {
    const companies = {};
    visitors.forEach(v => {
      if (!companies[v.company]) {
        companies[v.company] = {
          name: v.company,
          visits: 0,
          visitors: new Set(),
          purposes: {}
        };
      }
      companies[v.company].visits += 1;
      companies[v.company].visitors.add(v.name);
      
      if (!companies[v.company].purposes[v.purpose]) {
        companies[v.company].purposes[v.purpose] = 0;
      }
      companies[v.company].purposes[v.purpose] += 1;
    });

    return Object.values(companies)
      .map(c => ({
        ...c,
        uniqueVisitors: c.visitors.size
      }))
      .sort((a, b) => b.visits - a.visits);
  };

  // Get purpose statistics
  const getPurposeStats = () => {
    const purposes = {};
    visitors.forEach(v => {
      if (!purposes[v.purpose]) {
        purposes[v.purpose] = 0;
      }
      purposes[v.purpose] += 1;
    });
    return Object.entries(purposes)
      .map(([purpose, count]) => ({ purpose, count }))
      .sort((a, b) => b.count - a.count);
  };

  // Get monthly statistics
  const getMonthlyStats = () => {
    const months = {};
    visitors.forEach(v => {
      const date = new Date(v.date);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      if (!months[monthKey]) {
        months[monthKey] = 0;
      }
      months[monthKey] += 1;
    });
    return Object.entries(months)
      .map(([month, count]) => ({ month, count }))
      .sort((a, b) => a.month.localeCompare(b.month));
  };

  const hosts = getHosts();
  const companies = getCompanyStats();
  const purposes = getPurposeStats();
  const monthly = getMonthlyStats();

  const hostVisitors = selectedHost ? visitors.filter(v => v.name === selectedHost) : [];

  return (
    <div className="reports-container">
      <div className="report-tabs">
        <button
          className={`report-tab ${reportType === 'host' ? 'active' : ''}`}
          onClick={() => { setReportType('host'); setSelectedHost(null); }}
        >
          👥 Host-Based Report
        </button>
        <button
          className={`report-tab ${reportType === 'company' ? 'active' : ''}`}
          onClick={() => setReportType('company')}
        >
          🏢 Company Report
        </button>
        <button
          className={`report-tab ${reportType === 'purpose' ? 'active' : ''}`}
          onClick={() => setReportType('purpose')}
        >
          📋 Purpose Report
        </button>
        <button
          className={`report-tab ${reportType === 'monthly' ? 'active' : ''}`}
          onClick={() => setReportType('monthly')}
        >
          📈 Monthly Report
        </button>
      </div>

      <div className="report-content">
        {reportType === 'host' && (
          <div className="host-report">
            <div className="report-section">
              <h3>Visitor Summary</h3>
              <div className="host-list">
                {hosts.length > 0 ? (
                  hosts.map((host, index) => (
                    <div
                      key={index}
                      className={`host-card ${selectedHost === host.name ? 'selected' : ''}`}
                      onClick={() => setSelectedHost(host.name)}
                    >
                      <div className="host-header">
                        <h4>{host.name}</h4>
                        <span className="visit-badge">{host.visits} visits</span>
                      </div>
                      <p className="host-company">{host.company}</p>
                      <p className="host-purpose">{host.purpose}</p>
                      <p className="host-date">Last visit: {new Date(host.lastVisit).toLocaleDateString()}</p>
                    </div>
                  ))
                ) : (
                  <p className="no-data">No visitor data available</p>
                )}
              </div>
            </div>

            {selectedHost && (
              <div className="report-section">
                <h3>Visits by {selectedHost}</h3>
                <div className="visits-timeline">
                  {hostVisitors.map((visit, index) => (
                    <div key={index} className="visit-entry">
                      <div className="visit-date">
                        {new Date(visit.date).toLocaleDateString()}
                      </div>
                      <div className="visit-details">
                        <p><strong>Company:</strong> {visit.company}</p>
                        <p><strong>Purpose:</strong> {visit.purpose}</p>
                        <p><strong>Time:</strong> {new Date(visit.date).toLocaleTimeString()}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {reportType === 'company' && (
          <div className="company-report">
            <h3>Company Statistics</h3>
            <div className="stats-table">
              {companies.length > 0 ? (
                companies.map((company, index) => (
                  <div key={index} className="stat-row">
                    <div className="stat-col company-name">
                      <strong>{company.name}</strong>
                    </div>
                    <div className="stat-col">
                      <span className="stat-badge">{company.visits} visits</span>
                    </div>
                    <div className="stat-col">
                      <span className="stat-badge secondary">{company.uniqueVisitors} unique</span>
                    </div>
                    <div className="stat-col">
                      <div className="purposes">
                        {Object.entries(company.purposes).map(([purpose, count]) => (
                          <span key={purpose} className="purpose-tag">{purpose} ({count})</span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="no-data">No company data available</p>
              )}
            </div>
          </div>
        )}

        {reportType === 'purpose' && (
          <div className="purpose-report">
            <h3>Visits by Purpose</h3>
            <div className="purpose-list">
              {purposes.length > 0 ? (
                purposes.map((item, index) => (
                  <div key={index} className="purpose-item">
                    <div className="purpose-name">{item.purpose}</div>
                    <div className="purpose-bar">
                      <div
                        className="purpose-fill"
                        style={{
                          width: `${(item.count / Math.max(...purposes.map(p => p.count))) * 100}%`
                        }}
                      >
                        <span className="purpose-count">{item.count}</span>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="no-data">No purpose data available</p>
              )}
            </div>
          </div>
        )}

        {reportType === 'monthly' && (
          <div className="monthly-report">
            <h3>Monthly Visitor Trends</h3>
            <div className="monthly-chart">
              {monthly.length > 0 ? (
                monthly.map((item, index) => (
                  <div key={index} className="monthly-item">
                    <div className="month-label">{item.month}</div>
                    <div className="month-bar">
                      <div
                        className="month-fill"
                        style={{
                          height: `${(item.count / Math.max(...monthly.map(m => m.count))) * 200}px`
                        }}
                      >
                        <span className="month-count">{item.count}</span>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="no-data">No monthly data available</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Reports;
