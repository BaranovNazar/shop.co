import React, { useState, useEffect } from 'react';
import './Reviews.css';
import { api } from '../../../api/api';
import type { Review } from '../../../types/types';

interface ReviewsProps {
  productId: string | undefined;
}

const Reviews: React.FC<ReviewsProps> = ({ productId }) => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({
    rating: 5,
    review: '',
    username: ''
  });

  useEffect(() => {
    if (productId) {
      loadReviews();
    }
  }, [productId]);

  const loadReviews = async () => {
    if (!productId) return;
    
    setLoading(true);
    try {
      const result = await api.getGoodInformation(Number(productId));
      
      if (result.success && result.data?.reviews) {
        setReviews(result.data.reviews);
      }
    } catch (error) {
      console.error('Error loading reviews:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitReview = async () => {
    // Проверяем все возможные хранилища
    const userFromLocal = localStorage.getItem('user');
    const userFromSession = sessionStorage.getItem('user');
    const user = JSON.parse(userFromLocal || userFromSession || 'null');
    
    console.log('🔍 User from storage:', user);
    
    if (!user?.user_id) {
      alert('Please login to submit a review');
      return;
    }

    if (!newReview.review.trim()) {
      alert('Please write a review');
      return;
    }

    const reviewData = {
      good_id: Number(productId),
      user_id: user.user_id, // Используем реальный user_id из хранилища
      rating: newReview.rating,
      review: newReview.review,
      username: newReview.username || user.name || 'Anonymous'
    };

    console.log('🚀 Sending review data:', reviewData);

    try {
      const result = await api.addProductReview(reviewData);
      console.log('📨 API response:', result);
      
      if (result.success) {
        alert('Review submitted successfully!');
        setNewReview({ rating: 5, review: '', username: '' });
        setShowReviewForm(false);
        loadReviews();
      } else {
        alert(result.error?.message || 'Failed to submit review');
      }
    } catch (error: any) {
      console.error('Review submission error:', error);
      alert('Network error: ' + error.message);
    }
  };

  const renderStars = (rating: number) => {
    const fullStars = Math.round(rating);
    return '★'.repeat(fullStars) + '☆'.repeat(5 - fullStars);
  };

  const renderStarInput = (rating: number, onChange: (rating: number) => void) => {
    return (
      <div className="star-rating-input">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            className={`star-btn ${star <= rating ? 'active' : ''}`}
            onClick={() => onChange(star)}
          >
            ★
          </button>
        ))}
      </div>
    );
  };

  const averageRating = reviews.length > 0 
    ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
    : 0;

  if (loading) return <div className="loading">Loading reviews...</div>;

  return (
    <section className="reviews">
      <div className="reviews-container">
        <div className="reviews-header">
          <div className="tabs">
            <button className="tab active">Product Reviews ({reviews.length})</button>
          </div>
        </div>

        <div className="reviews-content">
          <div className="reviews-main">
            <div className="add-review-section">
              <button 
                className="write-review-btn"
                onClick={() => setShowReviewForm(!showReviewForm)}
              >
                {showReviewForm ? 'Cancel Review' : 'Write a Review'}
              </button>

              {showReviewForm && (
                <div className="review-form">
                  <h3>Write Your Review</h3>
                  
                  <div className="form-group">
                    <label>Your Rating:</label>
                    {renderStarInput(newReview.rating, (rating) => 
                      setNewReview({...newReview, rating})
                    )}
                  </div>

                  <div className="form-group">
                    <label>Your Name:</label>
                    <input
                      type="text"
                      placeholder="Enter your name"
                      value={newReview.username}
                      onChange={(e) => setNewReview({...newReview, username: e.target.value})}
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label>Your Review:</label>
                    <textarea
                      placeholder="Share your experience with this product..."
                      value={newReview.review}
                      onChange={(e) => setNewReview({...newReview, review: e.target.value})}
                      className="form-textarea"
                      rows={4}
                    />
                  </div>

                  <button 
                    className="submit-review-btn"
                    onClick={handleSubmitReview}
                  >
                    Submit Review
                  </button>
                </div>
              )}
            </div>

            <div className="reviews-list">
              {reviews.length > 0 ? (
                reviews.map((review, index) => (
                  <div key={review.review_id || index} className="review-card">
                    <div className="review-header">
                      <div className="review-rating">
                        <span className="stars">{renderStars(review.rating)}</span>
                        <span className="rating-value">{review.rating}/5</span>
                      </div>
                      <div className="review-author">
                        <span className="author-name">{review.username}</span>
                      </div>
                    </div>
                    <p className="review-text">{review.review}</p>
                    <div className="review-date">
                      {new Date(review.posted_at).toLocaleDateString()}
                    </div>
                  </div>
                ))
              ) : (
                <div className="no-reviews">
                  No reviews yet. Be the first to review this product!
                </div>
              )}
            </div>
          </div>

          <div className="reviews-sidebar">
            <div className="rating-summary">
              <h3 className="sidebar-title">Rating Summary</h3>
              {reviews.length > 0 && (
                <div className="average-rating">
                  <div className="avg-rating-number">
                    {averageRating.toFixed(1)}
                  </div>
                  <div className="avg-rating-stars">
                    {renderStars(averageRating)}
                  </div>
                  <div className="total-reviews">
                    Based on {reviews.length} review{reviews.length !== 1 ? 's' : ''}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;