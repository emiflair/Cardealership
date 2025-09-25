import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import "./Dealers.css";
import "../assets/style.css";
import positive_icon from "../assets/positive.png";
import neutral_icon from "../assets/neutral.png";
import negative_icon from "../assets/negative.png";
import review_icon from "../assets/reviewbutton.png";
import Header from "../Header/Header";

export default function Dealer() {
  const { id } = useParams();

  const [dealer, setDealer] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [unreviewed, setUnreviewed] = useState(false);
  const [loading, setLoading] = useState(true);

  const dealer_url = `/djangoapp/dealer/${id}/`;
  const reviews_url = `/djangoapp/reviews/dealer/${id}/`;
  const post_review = `/postreview/${id}`;
  const isLoggedIn = !!sessionStorage.getItem("username");

  const get_dealer = async () => {
    const res = await fetch(dealer_url);
    const data = await res.json();
    if (data.status === 200) {
      setDealer(data.dealer || data);
    } else {
      console.error("dealer fetch failed", data);
    }
  };

  const get_reviews = async () => {
    const res = await fetch(reviews_url);
    const data = await res.json();
    if (data.status === 200) {
      if (Array.isArray(data.reviews) && data.reviews.length > 0) {
        setReviews(data.reviews);
      } else {
        setUnreviewed(true);
      }
    } else {
      console.error("reviews fetch failed", data);
    }
    setLoading(false);
  };

  const senti_icon = (sentiment) =>
    sentiment === "positive" ? positive_icon :
    sentiment === "negative" ? negative_icon :
    neutral_icon;

  const getSentimentColor = (sentiment) => {
    switch(sentiment) {
      case "positive": return "#22c55e";  
      case "negative": return "#ef4444";
      default: return "#f59e0b";
    }
  };

  const getSentimentLabel = (sentiment) => {
    switch(sentiment) {
      case "positive": return "Positive";
      case "negative": return "Negative"; 
      default: return "Neutral";
    }
  };

  useEffect(() => {
    (async () => {
      try { await get_dealer(); } catch (e) { console.error(e); }
      try { await get_reviews(); } catch (e) { console.error(e); }
    })();
  }, [id]);

  return (
    <div className="dealer-page">
      <Header />
      <div className="dealer-container">
        {/* Dealer Header */}
        <div className="dealer-header">
          <div className="dealer-header-content">
            <div className="dealer-info">
              <h1 className="dealer-name">
                {dealer?.full_name || "Loading..."}
              </h1>
              {dealer && (
                <div className="dealer-address">
                  <span className="address-icon">📍</span>
                  <span>
                    {dealer.address}, {dealer.city}, {dealer.state} {dealer.zip}
                  </span>
                </div>
              )}
            </div>
            {isLoggedIn && (
              <div className="review-action">
                <a href={post_review} className="write-review-btn">
                  <img src={review_icon} alt="Write Review" />
                  <span>Write a Review</span>
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Reviews Section */}
        <div className="reviews-section">
          <h2 className="reviews-title">
            Customer Reviews
            {!loading && reviews.length > 0 && (
              <span className="reviews-count">({reviews.length})</span>
            )}
          </h2>

          <div className="reviews-content">
            {loading ? (
              <div className="reviews-loading">
                <div className="loading-spinner"></div>
                <span>Loading Reviews...</span>
              </div>
            ) : unreviewed ? (
              <div className="no-reviews">
                <div className="no-reviews-icon">💭</div>
                <h3>No reviews yet!</h3>
                <p>Be the first to share your experience with this dealership.</p>
                {isLoggedIn && (
                  <a href={post_review} className="first-review-btn">
                    Write the First Review
                  </a>
                )}
              </div>
            ) : (
              <div className="reviews-grid">
                {reviews.map((review, idx) => (
                  <div key={idx} className="review-card">
                    <div className="review-header">
                      <div className="reviewer-info">
                        <div className="reviewer-avatar">
                          {review.name?.charAt(0)?.toUpperCase() || "A"}
                        </div>
                        <div className="reviewer-details">
                          <div className="reviewer-name">{review.name}</div>
                          <div className="reviewer-vehicle">
                            {review.car_year} {review.car_make} {review.car_model}
                          </div>
                        </div>
                      </div>
                      <div className="sentiment-badge" 
                           style={{ backgroundColor: getSentimentColor(review.sentiment) }}>
                        <img src={senti_icon(review.sentiment)} 
                             className="sentiment-icon" 
                             alt={getSentimentLabel(review.sentiment)} />
                        <span>{getSentimentLabel(review.sentiment)}</span>
                      </div>
                    </div>
                    <div className="review-content">
                      <p>{review.review}</p>
                    </div>
                    {review.purchase_date && (
                      <div className="purchase-info">
                        <span className="purchase-label">Purchased:</span>
                        <span className="purchase-date">
                          {new Date(review.purchase_date).toLocaleDateString()}
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
