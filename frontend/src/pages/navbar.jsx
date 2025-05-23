import React from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {

    const Navigate=useNavigate()

  return (
    <nav className="bg-white shadow-md p-4 flex justify-between items-center">
      <div className="text-xl font-bold text-blue-600">
        <Link to="/">E-Commarce</Link>
      </div>
      <ul className="hidden md:flex space-x-6 text-gray-700">
        <li><Link to="/" className="hover:text-blue-500">Home</Link></li>
        <li><Link to="/login" className="hover:text-blue-500">Login</Link></li>
        <li><Link to="/register" className="hover:text-blue-500">Register</Link></li>
      </ul>
      <button className="md:hidden text-gray-700 focus:outline-none">
        {/* Hamburger Icon */}
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
    </nav>
  );
};

export default Navbar;