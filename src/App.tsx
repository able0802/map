import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from '@/components/Layout/Layout';
import Home from '@/pages/Home';
import Hospital from '@/pages/Hospital';
import Hotel from '@/pages/Hotel';
import Reservation from '@/pages/Reservation';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="hospital" element={<Hospital />} />
        <Route path="hotel" element={<Hotel />} />
        <Route path="reservation" element={<Reservation />} />
        {/* Fallback routes for bottom nav items not implemented */}
        <Route path="home-placeholder" element={<div className="p-4">Home Placeholder</div>} />
        <Route path="recent" element={<div className="p-4">Recent Placeholder</div>} />
        <Route path="taxi" element={<div className="p-4">Taxi Placeholder</div>} />
        <Route path="my" element={<div className="p-4">My Placeholder</div>} />
      </Route>
    </Routes>
  );
}

export default App;
