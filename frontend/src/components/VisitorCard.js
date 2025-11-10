import React from 'react';
import QRCode from 'qrcode.react';
import './VisitorCard.css';

function VisitorCard({ visitor, onPrint }) {
  const formatDate = (dateString) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return dateString;
    }
  };

  const qrValue = `VISITOR_ID:${visitor.id}|NAME:${visitor.name}`;

  return (
    <div className="visitor-card-container">
      <div className="card-controls">
        <button className="print-button" onClick={onPrint}>
          🖨️ Print Card
        </button>
      </div>

      <div className="printable-card">
        <div className="card-content">
          <div className="card-left">
            <div className="company-header">
              <div className="company-logo">🏢</div>
              <div className="company-info">
                <h1>VISITOR PASS</h1>
                <p className="company-name">Company Reception</p>
              </div>
            </div>

            <div className="visitor-details">
              <div className="detail-item">
                <span className="detail-label">VISITOR ID</span>
                <span className="detail-value">{visitor.id}</span>
              </div>

              <div className="detail-item">
                <span className="detail-label">NAME</span>
                <span className="detail-value">{visitor.name}</span>
              </div>

              <div className="detail-item">
                <span className="detail-label">COMPANY</span>
                <span className="detail-value">{visitor.company}</span>
              </div>

              <div className="detail-item">
                <span className="detail-label">PURPOSE</span>
                <span className="detail-value">{visitor.purpose}</span>
              </div>

              <div className="detail-item">
                <span className="detail-label">DATE</span>
                <span className="detail-value">{formatDate(visitor.date)}</span>
              </div>

              <div className="detail-item">
                <span className="detail-label">CONTACT</span>
                <span className="detail-value">{visitor.phone}</span>
              </div>
            </div>
          </div>

          <div className="card-right">
            <div className="qr-section">
              <p className="qr-label">SCAN FOR DETAILS</p>
              <div className="qr-code-wrapper">
                <QRCode
                  value={qrValue}
                  size={200}
                  level="H"
                  includeMargin={true}
                  renderAs="canvas"
                />
              </div>
              <p className="qr-instruction">Please present this pass at reception</p>
            </div>
          </div>
        </div>

        <div className="card-footer">
          <p>Valid for the date and time specified above</p>
          <p>For assistance, contact reception desk</p>
        </div>
      </div>

      <div className="card-info">
        <h3>Visitor Information</h3>
        <div className="info-grid">
          <div className="info-block">
            <label>Email:</label>
            <p>{visitor.email}</p>
          </div>
          <div className="info-block">
            <label>Phone:</label>
            <p>{visitor.phone}</p>
          </div>
          <div className="info-block">
            <label>Company:</label>
            <p>{visitor.company}</p>
          </div>
          <div className="info-block">
            <label>Visit Date:</label>
            <p>{formatDate(visitor.date)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default VisitorCard;
