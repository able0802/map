import React from 'react';
import { Outlet } from 'react-router-dom';
import BottomNav from './BottomNav';

const Layout = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex justify-center">
      <div className="w-full max-w-md bg-white min-h-screen relative pb-20 shadow-lg overflow-hidden">
        <Outlet />
        <BottomNav />
      </div>
    </div>
  );
};

export default Layout;
