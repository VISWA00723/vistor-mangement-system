import React, { useState, useEffect } from 'react';
import axios from 'axios';
import VisitorForm from './components/VisitorForm';
import VisitorList from './components/VisitorList';
import VisitorCard from './components/VisitorCard';
import Calendar from './components/Calendar';
import Reports from './components/Reports';
import './App.css';

const API_BASE_URL = 'http://192.168.5.28:5050/api';

function App() {
  const [visitors, setVisitors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedVisitor, setSelectedVisitor] = useState(null);
  const [showCard, setShowCard] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    fetchVisitors();
  }, []);

  const fetchVisitors = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/visitors`);
      setVisitors(response.data);
    } catch (error) {
      console.error('Error fetching visitors:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddVisitor = async (visitorData) => {
    try {
      setLoading(true);
      const response = await axios.post(`${API_BASE_URL}/visitors`, visitorData);
      setVisitors([...visitors, response.data]);
      setSelectedVisitor(response.data);
      setShowCard(true);
      setActiveTab('visitors');
    } catch (error) {
      console.error('Error adding visitor:', error);
      alert('Error adding visitor. Please check the form and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteVisitor = async (visitorId) => {
    if (window.confirm('Are you sure you want to delete this visitor?')) {
      try {
        await axios.delete(`${API_BASE_URL}/visitors/${visitorId}`);
        setVisitors(visitors.filter(v => v.id !== visitorId));
        if (selectedVisitor?.id === visitorId) {
          setSelectedVisitor(null);
          setShowCard(false);
        }
      } catch (error) {
        console.error('Error deleting visitor:', error);
        alert('Error deleting visitor');
      }
    }
  };

  const handleViewCard = (visitor) => {
    setSelectedVisitor(visitor);
    setShowCard(true);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="app">
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <h2>🏢 Visitor Management</h2>
          <button className="sidebar-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? '✕' : '☰'}
          </button>
        </div>
        
        <nav className="sidebar-nav">
          <button
            className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => { setActiveTab('dashboard'); setShowCard(false); }}
          >
            ⊙ Dashboard
          </button>
          <button
            className={`nav-item ${activeTab === 'register' ? 'active' : ''}`}
            onClick={() => { setActiveTab('register'); setShowCard(false); }}
          >
            ➕ Register Visitor
          </button>
          <button
            className={`nav-item ${activeTab === 'visitors' ? 'active' : ''}`}
            onClick={() => { setActiveTab('visitors'); setShowCard(false); }}
          >
            👥 Visitors
          </button>
          <button
            className={`nav-item ${activeTab === 'calendar' ? 'active' : ''}`}
            onClick={() => { setActiveTab('calendar'); setShowCard(false); }}
          >
            📅 Calendar
          </button>
          <button
            className={`nav-item ${activeTab === 'reports' ? 'active' : ''}`}
            onClick={() => { setActiveTab('reports'); setShowCard(false); }}
          >
            📊 Reports
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="main-wrapper">
        <header className="app-header">
          <div className="header-content">
            <h1>Visitor Management System</h1>
            <p>Manage and track company visitors</p>
          </div>
        </header>

        <div className="app-container">
          {showCard && selectedVisitor ? (
            <div className="card-view">
              <button className="back-button" onClick={() => setShowCard(false)}>
                ← Back
              </button>
              <VisitorCard visitor={selectedVisitor} onPrint={handlePrint} />
            </div>
          ) : (
            <>
              {activeTab === 'dashboard' && (
                <div className="dashboard">
                  <div className="stats-grid">
                    <div className="stat-card">
                      <div className="stat-icon">👥</div>
                      <div className="stat-content">
                        <h3>Total Visitors</h3>
                        <p className="stat-number">{visitors.length}</p>
                      </div>
                    </div>
                    <div className="stat-card">
                      <div className="stat-icon">📅</div>
                      <div className="stat-content">
                        <h3>Today's Visits</h3>
                        <p className="stat-number">
                          {visitors.filter(v => new Date(v.date).toDateString() === new Date().toDateString()).length}
                        </p>
                      </div>
                    </div>
                    <div className="stat-card">
                      <div className="stat-icon">🏢</div>
                      <div className="stat-content">
                        <h3>Companies</h3>
                        <p className="stat-number">
                          {new Set(visitors.map(v => v.company)).size}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'register' && (
                <div className="content-section">
                  <VisitorForm onSubmit={handleAddVisitor} loading={loading} />
                </div>
              )}

              {activeTab === 'visitors' && (
                <div className="content-section">
                  <VisitorList
                    visitors={visitors}
                    loading={loading}
                    onDelete={handleDeleteVisitor}
                    onViewCard={handleViewCard}
                    onRefresh={fetchVisitors}
                  />
                </div>
              )}

              {activeTab === 'calendar' && (
                <div className="content-section">
                  <Calendar visitors={visitors} />
                </div>
              )}

              {activeTab === 'reports' && (
                <div className="content-section">
                  <Reports visitors={visitors} />
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
