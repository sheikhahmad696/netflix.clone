import { useLocation, useNavigate } from 'react-router-dom';
import './Payment.css';
import { useState } from 'react';

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const plan = location.state || { name: 'Basic', resolution: '720p', price: 5.99 };
  const [subscribed, setSubscribed] = useState(false);

  const handlePayment = () => {
    setSubscribed(true);
    setTimeout(() => {
      navigate('/profile', { state: { subscribedPlan: plan.name } });
    }, 1500);
  };

  return (
    <div className="payment-container">
      <div className="payment-left">
        <img
          src="https://seeklogo.com/images/N/netflix-logo-6A5D357DF8-seeklogo.com.png"
          alt="Logo"
          className="payment-logo"
        />
        <h2>Subscribe to <span>{plan.name}</span></h2>
        <h1>£{plan.price} <span className="per-month">/ month</span></h1>
        <p className="terms">
          Terms • Privacy
        </p>
      </div>

      <div className="payment-right">
        <button className="gpay-button">G Pay</button>
        <p className="or">Or pay with card</p>

        <form className="payment-form">
          <input type="email" placeholder="Email" required />

          <div className="card-input-wrapper">
            <input type="text" placeholder="Card number" required />
            <div className="card-icons">
              <img src="https://img.icons8.com/color/48/visa.png" alt="Visa" />
              <img src="https://img.icons8.com/color/48/mastercard-logo.png" alt="Mastercard" />
              <img src="https://img.icons8.com/color/48/amex.png" alt="Amex" />
            </div>
          </div>

          <div className="payment-details">
            <input type="text" placeholder="MM / YY" required />
            <input type="text" placeholder="CVC" required />
          </div>

          <input type="text" placeholder="Name on card" required />

          <select required>
            <option value="">Billing country</option>
            <option>United Kingdom</option>
            <option>United States</option>
            <option>Pakistan</option>
            <option>India</option>
          </select>

          <input type="text" placeholder="Address" required />

          <button type="button" onClick={handlePayment} className="subscribe-btn">
            {subscribed ? 'Processing...' : `Subscribe to ${plan.name}`}
          </button>
        </form>

        <p className="disclaimer">
          By confirming your subscription, you allow this demo to charge your card for this payment and future payments in accordance with their terms.
        </p>
      </div>
    </div>
  );
};

export default Payment;
