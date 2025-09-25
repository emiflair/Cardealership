import React from 'react';
import './PageLayout.css';

const PageLayout = ({ 
    children, 
    title, 
    subtitle, 
    backgroundImage = false,
    className = "",
    headerContent = null 
}) => {
    return (
        <div className={`page-layout ${backgroundImage ? 'with-background' : ''} ${className}`}>
            {headerContent && (
                <div className="page-header-content">
                    {headerContent}
                </div>
            )}
            
            {(title || subtitle) && (
                <div className="page-header">
                    <div className="page-header-container">
                        {title && <h1 className="page-title">{title}</h1>}
                        {subtitle && <p className="page-subtitle">{subtitle}</p>}
                    </div>
                </div>
            )}
            
            <div className="page-content">
                <div className="page-container">
                    {children}
                </div>
            </div>
        </div>
    );
};

export default PageLayout;