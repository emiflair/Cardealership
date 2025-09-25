import React from 'react';
import './Loading.css';

const Loading = ({ message = "Loading..." }) => {
    return (
        <div className="loading-container">
            <div className="loading-content">
                {/* Car Logo Animation */}
                <div className="loading-logo">
                    🚗
                </div>
                
                {/* Loading Spinner */}
                <div className="loading-spinner">
                    <div className="spinner-ring"></div>
                    <div className="spinner-ring"></div>
                    <div className="spinner-ring"></div>
                </div>
                
                {/* Loading Message */}
                <div className="loading-message">
                    {message}
                </div>
                
                {/* Loading Dots Animation */}
                <div className="loading-dots">
                    <span className="dot"></span>
                    <span className="dot"></span>
                    <span className="dot"></span>
                </div>
            </div>
        </div>
    );
};

export default Loading;