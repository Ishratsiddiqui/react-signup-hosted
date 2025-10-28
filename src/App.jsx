import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import SignupForm from './components/SignupForm';
import LoginForm from './components/LoginForm';
import Welcome from './components/Welcome';
import './App.css';


function App() {
  return (
    <Router>

       <Routes>
        <Route path="/signup" element={<SignupForm />} />
        <Route path="/login" element={<LoginForm />} />
          <Route path="/welcome" element={<Welcome />} />
      </Routes>
      <nav style={{ textAlign: 'center', marginTop: '20px' }}>
        <Link to="/signup" style={{ marginRight: '20px' }}>Sign Up</Link>
        <Link to="/login">Login</Link>
      </nav>

     
    </Router>
  );
}

export default App;
