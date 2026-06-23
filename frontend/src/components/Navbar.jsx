import { Link } from 'react-router-dom';
import { Leaf, Users, Sprout, LayoutDashboard, LogIn, LogOut, Shield } from 'lucide-react';

const Navbar = ({ token, userRole, onLogout }) => {
  return (
    <nav style={{
      backgroundColor: 'var(--surface-color)',
      borderBottom: '1px solid var(--border-color)',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.02)',
      padding: '1rem 0',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      <div className="container flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2" style={{ fontSize: '1.5rem', fontWeight: '700' }}>
          <Leaf color="var(--accent-color)" size={32} />
          Smart<span style={{ color: 'var(--accent-color)' }}>Farmer</span>
        </Link>
        
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <Link to="/" className="btn btn-outline" style={{ border: 'none' }}>
            Home
          </Link>
          {token && (
            <>
              <Link to="/dashboard" className="btn btn-outline" style={{ border: 'none' }}>
                Dashboard
              </Link>
              <Link to="/farmers" className="btn btn-outline" style={{ border: 'none' }}>
                <Users size={20} /> Farmers
              </Link>
              <Link to="/crops" className="btn btn-outline" style={{ border: 'none' }}>
                <Sprout size={20} /> Crops
              </Link>
              {userRole === 'admin' && (
                <Link to="/users" className="btn btn-outline" style={{ border: 'none' }}>
                  <Shield size={20} /> Users
                </Link>
              )}
            </>
          )}
          
          <div style={{ width: '1px', height: '24px', backgroundColor: 'var(--border-color)', margin: '0 0.5rem' }}></div>
          
          {token ? (
            <button onClick={onLogout} className="btn btn-danger">
              <LogOut size={20} /> Logout
            </button>
          ) : (
            <Link to="/login" className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <LogIn size={20} /> Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
