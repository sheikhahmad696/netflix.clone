// Profile.js
import './Profile.css';
import Nav from '../Navbar/Navbar';
import { useNavigate, useLocation } from 'react-router-dom';
import { useState } from 'react';

function Profile() {
  const navigate = useNavigate();
  const location = useLocation();
  const subscribedPlan = location.state?.subscribedPlan || 'Basic';
  const plans = [
    { name: 'Premium', resolution: '4K + HDR', price: 13.99 },
    { name: 'Standard', resolution: '1080p', price: 8.99 },
    { name: 'Basic', resolution: '720p', price: 5.99 },
  ];

  const handleSubscribe = (plan) => {
    navigate('/payment', { state: plan });
  };

  return (
    <div className="profile">
      <Nav />
      <div className="profile__body">
        <h1>Edit Profile</h1>
        <div className="profile__info">
          <img
            className="profile__avatar"
            src="https://wallpapers.com/images/hd/netflix-profile-pictures-1000-x-1000-88wkdmjrorckekha.jpg"
            alt="User Avatar"
          />
          <div className="profile__details">
            <div className="profile__plans">
              <h3>Sheikh Ahmad</h3>
              <button
              onClick={() => navigate('/')}
              className="profile__signout">Sign Out</button>
            </div>
          </div>
        </div>

        <div className="profile__plans">
          <h4>Plans</h4>
          {plans.map((plan) => (
            <div key={plan.name} className="profile__plan">
              <div className="profile__planInfo">
                <h5>{plan.name}</h5>
                <h6>{plan.resolution}</h6>
              </div>
              {subscribedPlan === plan.name ? (
                <button className="profile__current">Current Package</button>
              ) : (
                <button
                  className="profile__subscribe"
                  onClick={() => handleSubscribe(plan)}
                >
                  Subscribe
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Profile;
