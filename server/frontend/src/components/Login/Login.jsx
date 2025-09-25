import React, { useState } from 'react';
import Header from '../Header/Header';
import PageLayout from '../Layout/PageLayout';
import Loading from '../Loading/Loading';
import "./Login.css";

const Login = ({ onClose }) => {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [open, setOpen] = useState(true);

  let login_url = window.location.origin + "/djangoapp/login/";

  const login = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await fetch(login_url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          "userName": userName,
          "password": password
        }),
      });
      
      const json = await res.json();
      
      if (json.status != null && json.status === "Authenticated") {
        sessionStorage.setItem('username', json.userName);
        setTimeout(() => {
          setOpen(false);
        }, 1000); // Show success loading for 1 second
      } else {
        setIsLoading(false);
        alert("The user could not be authenticated.");
      }
    } catch (error) {
      setIsLoading(false);
      alert("An error occurred during login. Please try again.");
    }
  };

  if (!open) {
    window.location.href = "/";
  }

  if (isLoading) {
    return <Loading message="Signing you in..." />;
  }

  return (
    <div>
      <Header />
      <PageLayout 
        title="Welcome Back" 
        subtitle="Sign in to access your dealership account and manage your preferences"
        className="login-page"
      >
        <div className="professional-form">
          <form onSubmit={login}>
            <div className="form-group">
              <label className="form-label" htmlFor="username">Username</label>
              <input 
                type="text" 
                id="username"
                name="username" 
                placeholder="Enter your username" 
                className="form-input" 
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                required
              />
            </div>
            
            <div className="form-group">
              <label className="form-label" htmlFor="password">Password</label>
              <input 
                id="password"
                name="password" 
                type="password" 
                placeholder="Enter your password" 
                className="form-input" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            
            <div className="form-actions">
              <button className="professional-btn" type="submit">
                Sign In
              </button>
              <button 
                className="professional-btn secondary" 
                type="button" 
                onClick={() => setOpen(false)}
              >
                Cancel
              </button>
            </div>
            
            <div className="form-footer">
              <p>Don't have an account? <a href="/register" className="register-link">Register Now</a></p>
            </div>
          </form>
        </div>
      </PageLayout>
    </div>
  );
};

export default Login;
