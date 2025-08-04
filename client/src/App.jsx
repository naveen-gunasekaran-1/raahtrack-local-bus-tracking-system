import React from 'react';
import Navbar from './components/Navbar';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './Login';
import Track from './pages/passenger-pages/Track';
import Search from './pages/passenger-pages/Search';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/driver" element={<Track />} />
        <Route path="/passenger" element={<Search />} />
      </Routes>
      </BrowserRouter>
  );
}

export default App;
