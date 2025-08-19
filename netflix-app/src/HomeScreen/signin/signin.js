import React, { useRef } from 'react';
import { auth } from '../../firebase';
import { useNavigate } from 'react-router-dom';
import './signin.css';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from 'firebase/auth';

function SignIn() {
  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  const navigate = useNavigate();

  const signin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(
        auth,
        emailRef.current.value,
        passwordRef.current.value
      );
      navigate('/home');
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className='signin'>
      <form className='signin__form' onSubmit={signin}>
        <h1>Sign-In</h1>
        <input
          ref={emailRef}
          type='email'
          placeholder='Email'
          className='signin__input'
          required
        />
        <input
          ref={passwordRef}
          type='password'
          placeholder='Password'
          className='signin__input'
          required
        />
        <button type='submit' className='signin__button'>
          Sign In
        </button>
        <h4>
          <span className='signin__gray'>New to Netflix? </span>
          <span 
          onClick={() => navigate('/Profile')}
          className='signin__link'>
            Sign Up now.
          </span>
        </h4>
        <p>
        <h4>Email: "sheikhahmad@gmail.com"
        Password: "Ahmad@696"</h4>
        </p>
    
      </form>
    </div>
  );
}

export default SignIn;
