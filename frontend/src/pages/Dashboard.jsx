import { useEffect, useState } from 'react';
import { fetchFarmers, fetchCrops } from '../services/api';
import { Users, Sprout, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [stats, setStats] = useState({ farmers: 0, crops: 0 });

  useEffect(() => {
    const loadStats = async () => {
      try {
        const [farmers, crops] = await Promise.all([fetchFarmers(), fetchCrops()]);
        setStats({ farmers: farmers.length, crops: crops.length });
      } catch (err) {
        console.error("Failed to load dashboard stats", err);
      }
    };
    loadStats();
  }, []);

  return (
    <div className="container" style={{ marginTop: '2rem' }}>
      <div style={{
        backgroundColor: 'var(--surface-color)',
        padding: '3rem 2rem',
        borderRadius: '16px',
        border: '1px solid var(--border-color)',
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.05)',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: '4px',
          background: 'linear-gradient(90deg, var(--accent-color), #34d399)'
        }}></div>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>Welcome to <span style={{ color: 'var(--accent-color)' }}>SmartFarmer</span></h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
          Your complete, AI-powered ecosystem for managing agriculture efficiently and maximizing yield.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
        <div className="card text-center">
          <Users size={48} color="var(--accent-color)" style={{ margin: '0 auto 1rem' }} />
          <h2>{stats.farmers}</h2>
          <p>Registered Farmers</p>
          <Link to="/farmers" className="btn btn-primary mt-4">Manage Farmers</Link>
        </div>

        <div className="card text-center">
          <Sprout size={48} color="var(--accent-color)" style={{ margin: '0 auto 1rem' }} />
          <h2>{stats.crops}</h2>
          <p>Active Crops</p>
          <Link to="/crops" className="btn btn-primary mt-4">Manage Crops</Link>
        </div>

        <div className="card text-center">
          <TrendingUp size={48} color="var(--accent-color)" style={{ margin: '0 auto 1rem' }} />
          <h2>AI Module</h2>
          <p>Yield Prediction & Disease Detection</p>
          <Link to="/ai" className="btn btn-primary mt-4">Go to AI Center</Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
