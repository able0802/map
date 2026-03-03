import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Map as MapIcon, Clock, Car, User } from 'lucide-react';
import { cn } from '@/utils/cn';

const BottomNav = () => {
  const navItems = [
    { name: 'Home', icon: Home, path: '/home-placeholder' }, // Placeholder path as Home is usually Map in this app
    { name: 'Map', icon: MapIcon, path: '/' },
    { name: 'Recent', icon: Clock, path: '/recent' },
    { name: 'Taxi', icon: Car, path: '/taxi' },
    { name: 'My', icon: User, path: '/my' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 py-2 px-4 flex justify-between items-center z-50 max-w-md mx-auto">
      {navItems.map((item) => (
        <NavLink
          key={item.name}
          to={item.path}
          className={({ isActive }) =>
            cn(
              "flex flex-col items-center gap-1 min-w-[3rem]",
              isActive || (item.name === 'Map' && location.pathname === '/') 
                ? "text-primary font-medium" 
                : "text-gray-500"
            )
          }
        >
          <item.icon size={24} />
          <span className="text-xs">{item.name}</span>
        </NavLink>
      ))}
    </nav>
  );
};

export default BottomNav;
