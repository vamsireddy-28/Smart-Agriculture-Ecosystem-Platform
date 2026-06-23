import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, TrendingDown, Leaf, Globe, Sun } from 'lucide-react';
import { fetchTrendingCrops } from '../services/api';

const HomePage = () => {
  const [trendingCrops, setTrendingCrops] = useState([]);

  useEffect(() => {
    const loadTrends = async () => {
      try {
        const data = await fetchTrendingCrops();
        setTrendingCrops(data);
      } catch (err) {
        console.error("Failed to load trending crops", err);
      }
    };
    loadTrends();
  }, []);

  return (
    <div style={{ width: '100%', overflowX: 'hidden' }}>
      
      {/* Hero Section */}
      <section style={{
        position: 'relative',
        width: '100%',
        minHeight: '80vh',
        backgroundImage: 'url("https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&w=1920&q=80")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#ffffff'
      }}>
        {/* Dark Overlay for text readability */}
        <div style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)'
        }}></div>
        
        <div style={{
          position: 'relative',
          zIndex: 10,
          textAlign: 'center',
          maxWidth: '800px',
          padding: '2rem'
        }}>
          <h1 style={{ fontSize: '4rem', fontWeight: 'bold', marginBottom: '1rem', color: '#ffffff' }}>
            Cultivating the <span style={{ color: '#34d399' }}>Future</span>
          </h1>
          <p style={{ fontSize: '1.5rem', marginBottom: '2rem', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>
            Empowering farmers with AI-driven insights, real-time market trends, and a complete ecosystem for sustainable agriculture.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <Link to="/register" className="btn" style={{ backgroundColor: '#10b981', color: 'white', fontSize: '1.2rem', padding: '1rem 2rem' }}>Join the Movement</Link>
            <Link to="/ai" className="btn btn-outline" style={{ borderColor: '#ffffff', color: '#ffffff', fontSize: '1.2rem', padding: '1rem 2rem' }}>Explore AI Tools</Link>
          </div>
        </div>
      </section>

      {/* About Agriculture Section */}
      <section className="container" style={{ padding: '5rem 2rem' }}>
        <div className="text-center mb-4">
          <Leaf size={48} color="var(--accent-color)" style={{ margin: '0 auto 1rem' }} />
          <h2 style={{ fontSize: '2.5rem' }}>Modern Agriculture</h2>
          <p style={{ maxWidth: '700px', margin: '0 auto', fontSize: '1.2rem' }}>
            Agriculture is the backbone of our global economy. Today, we merge traditional farming wisdom with cutting-edge artificial intelligence to maximize yield, reduce environmental impact, and secure the global food supply chain.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '4rem' }}>
          <div className="card text-center" style={{ padding: '2rem' }}>
            <Sun size={40} color="#f59e0b" style={{ margin: '0 auto 1rem' }} />
            <h3>Sustainable Farming</h3>
            <p>Implement crop rotation and precision irrigation to ensure soil health for generations to come.</p>
          </div>
          <div className="card text-center" style={{ padding: '2rem' }}>
            <Globe size={40} color="#3b82f6" style={{ margin: '0 auto 1rem' }} />
            <h3>Global Market Access</h3>
            <p>Connect directly with international buyers, bypassing middlemen to increase your profit margins.</p>
          </div>
        </div>
      </section>

      {/* Trending Crops Section */}
      <section style={{ backgroundColor: 'var(--surface-hover)', padding: '5rem 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
            <div>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Trending Crops</h2>
              <p>Based on real-time news and social media metrics</p>
            </div>
            <TrendingUp size={48} color="var(--text-secondary)" />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
            {trendingCrops.length > 0 ? (
              trendingCrops.map(crop => (
                <div key={crop.id} className="card" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                  <img 
                    src={crop.imageUrl} 
                    alt={crop.name} 
                    style={{ width: '100%', height: '250px', objectFit: 'cover' }} 
                  />
                  <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                      <h3 style={{ margin: 0, fontSize: '1.8rem' }}>{crop.name}</h3>
                      <div style={{ 
                        display: 'flex', alignItems: 'center', gap: '0.25rem', 
                        color: crop.trendDirection === 'up' ? '#10b981' : '#ef4444',
                        fontWeight: 'bold', fontSize: '1.2rem',
                        backgroundColor: crop.trendDirection === 'up' ? '#ecfdf5' : '#fef2f2',
                        padding: '0.25rem 0.75rem', borderRadius: '999px'
                      }}>
                        {crop.trendDirection === 'up' ? <TrendingUp size={20} /> : <TrendingDown size={20} />}
                        {crop.trendPercentage}%
                      </div>
                    </div>
                    <h4 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem', lineHeight: '1.4' }}>"{crop.headline}"</h4>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: 0 }}>{crop.description}</p>
                  </div>
                </div>
              ))
            ) : (
              <p>Loading trending data...</p>
            )}
          </div>
        </div>
      </section>

    </div>
  );
};

export default HomePage;
