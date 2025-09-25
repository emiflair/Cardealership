import React, { useState, useEffect } from "react";
import "./Dealers.css";
import "../assets/style.css";
import Header from "../Header/Header";
import PageLayout from '../Layout/PageLayout';
import Loading from '../Loading/Loading';
import review_icon from "../assets/reviewicon.png";

const Dealers = () => {
  const [dealersList, setDealersList] = useState([]);
  const [states, setStates] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFiltering, setIsFiltering] = useState(false);

  // If your Django route is /djangoapp/get_dealers/, change it here.
  const dealersRoot = "/djangoapp/get_dealers/"; // trailing slash matters
  
  const fetchDealers = async (state) => {
    if (state) {
      setIsFiltering(true);
    } else {
      setIsLoading(true);
    }

    try {
      const url =
        state && state !== "All"
          ? `${dealersRoot}?state=${encodeURIComponent(state)}`
          : dealersRoot;

      const res = await fetch(url, { method: "GET" });
      const ret = await res.json();

      // Normalize the payload (either {status, dealers: []} or just [])
      const all = Array.isArray(ret?.dealers)
        ? ret.dealers
        : Array.isArray(ret)
        ? ret
        : [];

      if (ret?.status === 200 || Array.isArray(ret)) {
        setDealersList(all);
        setStates(
          [...new Set(all.map((d) => d.state).filter(Boolean))].sort()
        );
      } else {
        setDealersList([]);
      }
    } catch (e) {
      console.error("Failed to fetch dealers:", e);
      setDealersList([]);
    } finally {
      setIsLoading(false);
      setIsFiltering(false);
    }
  };

  useEffect(() => {
    fetchDealers();
  }, []);

  const onStateChange = (e) => fetchDealers(e.target.value);
  const isLoggedIn = sessionStorage.getItem("username") != null;

  if (isLoading) {
    return <Loading message="Loading dealerships..." />;
  }

  return (
    <div>
      <Header />
      <PageLayout 
        title="Find Your Perfect Dealership" 
        subtitle="Discover trusted car dealerships in your area with verified reviews and ratings"
        className="dealers-page"
      >
        <div className="dealers-container">
          <div className="filters-section">
            <div className="filter-group">
              <label htmlFor="state" className="filter-label">Filter by State:</label>
              <select
                name="state"
                id="state"
                className="professional-select"
                defaultValue=""
                onChange={onStateChange}
                disabled={isFiltering}
              >
                <option value="" disabled hidden>
                  Select State
                </option>
                <option value="All">All States</option>
                {states.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              {isFiltering && <div className="filter-spinner">⟳</div>}
            </div>
          </div>

          <div className="dealers-grid">
            {dealersList.length === 0 ? (
              <div className="no-dealers">
                <div className="no-dealers-icon">🏪</div>
                <h3>No Dealerships Found</h3>
                <p>Try selecting a different state or check back later.</p>
              </div>
            ) : (
              dealersList.map((dealer) => (
                <div key={dealer.id} className="dealer-card">
                  <div className="dealer-header">
                    <h3 className="dealer-name">
                      <a href={`/dealer/${dealer.id}`}>{dealer.full_name}</a>
                    </h3>
                    <span className="dealer-id">#{dealer.id}</span>
                  </div>
                  
                  <div className="dealer-details">
                    <div className="detail-item">
                      <span className="detail-label">📍 Location:</span>
                      <span className="detail-value">{dealer.city}, {dealer.state}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">🏠 Address:</span>
                      <span className="detail-value">{dealer.address}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">📫 ZIP Code:</span>
                      <span className="detail-value">{dealer.zip}</span>
                    </div>
                  </div>

                  <div className="dealer-actions">
                    <a href={`/dealer/${dealer.id}`} className="professional-btn view-btn">
                      View Details
                    </a>
                    {isLoggedIn && (
                      <a href={`/postreview/${dealer.id}`} className="professional-btn review-btn">
                        <img src={review_icon} alt="Review" className="btn-icon" />
                        Write Review
                      </a>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </PageLayout>
    </div>
  );
};

export default Dealers;
