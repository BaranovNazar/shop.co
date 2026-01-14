import React, { useState, useEffect } from 'react';
import './WebsiteReviews.css';
import { api } from '../../../api/api';
import type { WebsiteReview } from '../../../types/types';


const WebsiteReviews: React.FC = () => {
  const [reviews, setReviews] = useState<WebsiteReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({
    rating: 5,
    review: '',
    username: ''
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadWebsiteReviews();
  }, []);

  const loadWebsiteReviews = async () => {
    console.log('🔄 Loading website reviews...');
    setLoading(true);
    try {
      const result = await api.getWebsiteReviews();
      console.log('📨 getWebsiteReviews response:', result);
      
      if (result.success && result.data) {
        console.log(`✅ Loaded ${result.data.length} reviews`);
        setReviews(result.data);
      } else {
        console.error('❌ Failed to load reviews:', result.error);
      }
    } catch (error) {
      console.error('🚨 Error loading website reviews:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitReview = async () => {
    console.log('🎯 Starting review submission...');
    
    // Получаем пользователя
    const user = JSON.parse(localStorage.getItem('user') || sessionStorage.getItem('user') || 'null');
    console.log('👤 Current user:', user);
    
    if (!user?.user_id) {
      alert('Please login to submit a review');
      return;
    }

    // Валидация
    if (!newReview.review.trim()) {
      alert('Please write a review');
      return;
    }

    // Подготавливаем данные
    const reviewData = {
      user_id: user.user_id,
      rating: newReview.rating,
      review: newReview.review.trim(),
      reviewer_name: newReview.username.trim() || user.name || 'Anonymous'
    };

    console.log('🚀 Sending review data:', reviewData);
    setSubmitting(true);

    try {
      // Отправляем отзыв
      const result = await api.addWebsiteReview(reviewData);
      console.log('📨 addWebsiteReview response:', result);
      
      if (result.success) {
        console.log('✅ Review submitted successfully!');
        alert('Thank you for your review! 🎉');
        
        // Сбрасываем форму
        setNewReview({ rating: 5, review: '', username: '' });
        setShowReviewForm(false);
        
        // Ждем немного и обновляем список
        console.log('🔄 Waiting before reloading reviews...');
        setTimeout(async () => {
          await loadWebsiteReviews();
          console.log('✅ Reviews reloaded after submission');
        }, 500);
        
      } else {
        console.error('❌ API returned error:', result.error);
        alert(result.error?.message || 'Failed to submit review. Please try again.');
      }
      
    } catch (error: any) {
      console.error('🚨 Network error:', error);
      alert('Network error: ' + error.message);
    } finally {
      setSubmitting(false);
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
            disabled={submitting}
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
    <section className="website-reviews">
      <div className="reviews-container">
        <div className="reviews-header">
          <h2>Website Reviews</h2>
          <p>See what our customers say about our website</p>
          
          {/* Кнопка для принудительного обновления */}
          <button 
            onClick={loadWebsiteReviews}
            className="refresh-btn"
            disabled={loading}
          >
            {loading ? 'Refreshing...' : 'Refresh'}
          </button>
        </div>

        <div className="reviews-content">
          <div className="reviews-main">
            <div className="add-review-section">
              <button 
                className="write-review-btn"
                onClick={() => setShowReviewForm(!showReviewForm)}
                disabled={submitting}
              >
                {showReviewForm ? 'Cancel Review' : 'Write Website Review'}
              </button>

              {showReviewForm && (
                <div className="review-form">
                  <h3>Share Your Experience</h3>
                  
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
                      disabled={submitting}
                    />
                  </div>

                  <div className="form-group">
                    <label>Your Review:</label>
                    <textarea
                      placeholder="What do you think about our website? Share your experience..."
                      value={newReview.review}
                      onChange={(e) => setNewReview({...newReview, review: e.target.value})}
                      className="form-textarea"
                      rows={4}
                      disabled={submitting}
                    />
                  </div>

                  <button 
                    className="submit-review-btn"
                    onClick={handleSubmitReview}
                    disabled={submitting || !newReview.review.trim()}
                  >
                    {submitting ? 'Submitting...' : 'Submit Website Review'}
                  </button>
                  
                  {submitting && (
                    <div className="submitting-message">
                      ⏳ Adding your review...
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="reviews-list">
              {reviews.length > 0 ? (
                reviews.map((review) => (
                  <div key={review.review_id} className="review-card">
                    <div className="review-header">
                      <div className="review-rating">
                        <span className="stars">{renderStars(review.rating)}</span>
                        <span className="rating-value">{review.rating}/5</span>
                      </div>
                      <div className="review-author">
                        <span className="author-name">{review.reviewer_name}</span>
                      </div>
                    </div>
                    <p className="review-text">{review.review}</p>
                    <div className="review-date">
                      {new Date(review.created_at).toLocaleDateString()}
                    </div>
                  </div>
                ))
              ) : (
                <div className="no-reviews">
                  No website reviews yet. Be the first to share your experience!
                </div>
              )}
            </div>
          </div>

          <div className="reviews-sidebar">
            <div className="rating-summary">
              <h3 className="sidebar-title">Website Rating</h3>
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

export default WebsiteReviews;