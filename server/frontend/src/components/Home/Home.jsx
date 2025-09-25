import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../Header/Header';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();

  const handleViewDealerships = () => {
    navigate('/dealers');
  };

  return (
    <div className="home-container">
      <Header />
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="welcome-text">Welcome to our Dealerships!</h1>
          <button className="view-dealerships-btn" onClick={handleViewDealerships}>
            View Dealerships
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;