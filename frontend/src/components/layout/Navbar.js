import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';

const Navbar = () => {
  const { isAuthenticated, logout, user } = useContext(AuthContext);

  const authLinks = (
    <ul>
      <li>
        <Link to="/dashboard">Dashboard</Link>
      </li>
      <li>
        <Link to="/stocks/search">Search</Link>
      </li>
      <li>
        <Link to="/stocks/compare">Compare</Link>
      </li>
      <li>
        <Link to="/watchlist/create">Create Watchlist</Link>
      </li>
      <li>
        <a onClick={logout} href="#!">
          Logout
        </a>
      </li>
    </ul>
  );

  const guestLinks = (
    <ul>
      <li>
        <Link to="/login">Login</Link>
      </li>
      <li>
        <Link to="/register">Register</Link>
      </li>
    </ul>
  );

  return (
    <nav className="navbar">
      <h1>
        <Link to="/">
          <i className="fas fa-chart-line"></i> StockAnalysis
        </Link>
      </h1>
      {isAuthenticated && user && (
        <span className="welcome">Welcome, {user.username}</span>
      )}
      {isAuthenticated ? authLinks : guestLinks}
    </nav>
  );
};

export default Navbar;