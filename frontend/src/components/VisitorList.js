import React from 'react';
import './VisitorList.css';

function VisitorList({ visitors, loading, onDelete, onViewCard, onRefresh }) {
  const formatDate = (dateString) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleString();
    } catch {
      return dateString;
    }
  };

  if (loading) {
    return <div className="loading">Loading visitors...</div>;
  }

  if (visitors.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📭</div>
        <h3>No Visitors Yet</h3>
        <p>Register your first visitor to get started!</p>
      </div>
    );
  }

  return (
    <div className="visitor-list-container">
      <div className="list-header">
        <h2>Registered Visitors</h2>
        <button className="refresh-button" onClick={onRefresh}>
          🔄 Refresh
        </button>
      </div>

      <div className="visitors-grid">
        {visitors.map(visitor => (
          <div key={visitor.id} className="visitor-card">
            <div className="card-header">
              <div className="visitor-id">{visitor.id}</div>
              <div className="visit-date">{formatDate(visitor.date)}</div>
            </div>

            <div className="card-body">
              <div className="info-row">
                <span className="label">Name:</span>
                <span className="value">{visitor.name}</span>
              </div>
              <div className="info-row">
                <span className="label">Email:</span>
                <span className="value email">{visitor.email}</span>
              </div>
              <div className="info-row">
                <span className="label">Phone:</span>
                <span className="value">{visitor.phone}</span>
              </div>
              <div className="info-row">
                <span className="label">Company:</span>
                <span className="value">{visitor.company}</span>
              </div>
              <div className="info-row">
                <span className="label">Purpose:</span>
                <span className="value">{visitor.purpose}</span>
              </div>
            </div>

            <div className="card-actions">
              <button
                className="action-button view-button"
                onClick={() => onViewCard(visitor)}
                title="View and print visitor card"
              >
                🎫 View Card
              </button>
              <button
                className="action-button delete-button"
                onClick={() => onDelete(visitor.id)}
                title="Delete visitor"
              >
                🗑️ Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default VisitorList;
