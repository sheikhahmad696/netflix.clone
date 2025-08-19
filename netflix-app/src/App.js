import './App.css';
import HomeScreen from './HomeScreen/HomeScreen';
import LoginScreen from './HomeScreen/login/loginScreen';
import Profile from './HomeScreen/Profile/Profile';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { auth } from './firebase';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { login, logout, selectuser } from './features/counter/userSlice';
import Plans from './HomeScreen/Plans/Plans';
import Payment from './HomeScreen/Payment/Payment';

function App() {
  const user = useSelector(selectuser); 
  const dispatch = useDispatch();
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) {
        console.log('User is signed in:', user);
        dispatch(login ({
          uid: user.uid,
          email: user.email,
        }));
      } else {
        console.log('No user is signed in');
        dispatch(logout())
      }
    });
    
    return () => unsubscribe();
  },[]);

  return (
    <div className="App">
      <Router>
        <Routes>
          <Route index path="/" element={!user? <LoginScreen /> : <LoginScreen />} />
          <Route path="/home" element={<HomeScreen />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/plans" element={<Plans/>} />
          <Route path='Payment'element={<Payment/>} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
