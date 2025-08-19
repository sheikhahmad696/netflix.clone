import React, { useState } from 'react';
import './loginScreen.css';
import Signin from '../signin/signin';


function Login() {
  const [signin, setSignin] = useState(false);

  return (
    <div className='loginScreen'>
      <div className='loginScreen__background'>
        <img
          className='loginScreen__logo'
          src='https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg'
          alt='Netflix Logo'
          
        />
        <button
          onClick={() => setSignin(true)}
          className='loginScreen__button'
        >
          Sign In
        </button>
        <div className='loginScreen__gradient'></div>
      </div>

      <div className='loginScreen__body'>
        {signin ? (
          <Signin/>
        ) : (
          <>
            <h1>Unlimited films, TV programmes and more,</h1>
            <h2>Watch anywhere. Cancel at any time.</h2>
            <h3>
              Ready to watch? Enter your email to create or restart your membership.
            </h3>
            <div className="loginScreen__input">
              <form>
                <input
                  type='email'
                  placeholder='Email Address'
                />
                <button
                  onClick={() => setSignin(true)}
                  className='loginScreen__getStarted'
                  type='button'
                >
                  GET STARTED
                </button>
              </form>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Login;
