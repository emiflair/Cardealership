import React, { useState } from "react";
import Header from '../Header/Header';
import PageLayout from '../Layout/PageLayout';
import Loading from '../Loading/Loading';
import "./Register.css";

const Register = () => {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const register = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    const register_url = `${window.location.origin}/djangoapp/register/`;

    try {
      const res = await fetch(register_url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userName, password, firstName, lastName, email }),
      });

      const json = await res.json().catch(() => ({}));

      if (res.ok && json.status) {
        sessionStorage.setItem("username", json.userName || userName);
        setTimeout(() => {
          window.location.href = window.location.origin;
        }, 1000); // Show success loading for 1 second
      } else {
        setIsLoading(false);
        if (res.status === 409 || json.status === "exists") {
          alert("That username is already registered.");
        } else {
          alert(json.detail || "Registration failed. Please try again.");
        }
      }
    } catch (err) {
      setIsLoading(false);
      alert("Network error. Please try again.");
    }
  };

  if (isLoading) {
    return <Loading message="Creating your account..." />;
  }

  return (
    <div>
      <Header />
      <PageLayout 
        title="Join Our Community" 
        subtitle="Create your dealership account to access exclusive features and manage your preferences"
        className="register-page"
      >
        <div className="professional-form">
          <form onSubmit={register}>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="firstName">First Name</label>
                <input 
                  type="text" 
                  id="firstName"
                  name="first_name" 
                  placeholder="Enter your first name" 
                  className="form-input" 
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  required
                />
              </div>
              
              <div className="form-group">
                <label className="form-label" htmlFor="lastName">Last Name</label>
                <input 
                  type="text" 
                  id="lastName"
                  name="last_name" 
                  placeholder="Enter your last name" 
                  className="form-input" 
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="username">Username</label>
              <input 
                type="text" 
                id="username"
                name="username" 
                placeholder="Choose a unique username" 
                className="form-input" 
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="email">Email Address</label>
              <input 
                type="email" 
                id="email"
                name="email" 
                placeholder="Enter your email address" 
                className="form-input" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="password">Password</label>
              <input 
                type="password" 
                id="password"
                name="password" 
                placeholder="Create a secure password" 
                className="form-input" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            
            <div className="form-actions">
              <button className="professional-btn" type="submit">
                Create Account
              </button>
              <button 
                className="professional-btn secondary" 
                type="button" 
                onClick={() => window.location.href = "/"}
              >
                Cancel
              </button>
            </div>
            
            <div className="form-footer">
              <p>Already have an account? <a href="/login" className="register-link">Sign In</a></p>
            </div>
          </form>
        </div>
      </PageLayout>
    </div>
  );
};

export default Register;
