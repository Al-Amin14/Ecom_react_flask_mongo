import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const RegisterPage = () => {

    const Navigate=useNavigate()

  const [formData, setFormData] = useState({
    companyName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleRegister = (e) => {
    e.preventDefault();

    const { password ,  confirmPassword }  = formData

    if (password !== confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    // Handle registration logic here (e.g., API call)
    console.log('Registering with:', formData);
    
    Navigate("/login")
    
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form 
        onSubmit={handleRegister}
        className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-lg space-y-5"
      >
        <h2 className="text-2xl font-bold text-center text-blue-600">Register</h2>

        <div>
          <label className="block mb-1 text-sm text-gray-700">Company Name</label>
          <input
            type="text"
            name="companyName"
            value={formData.companyName}
            onChange={handleChange}
            required
            className="w-full p-3 border border-gray-300 rounded-lg"
            placeholder="Your Company"
          />
        </div>

        <div>
          <label className="block mb-1 text-sm text-gray-700">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full p-3 border border-gray-300 rounded-lg"
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label className="block mb-1 text-sm text-gray-700">Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            className="w-full p-3 border border-gray-300 rounded-lg"
            placeholder="+1234567890"
          />
        </div>

        <div>
          <label className="block mb-1 text-sm text-gray-700">Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            className="w-full p-3 border border-gray-300 rounded-lg"
            placeholder="Enter Password"
          />
        </div>

        <div>
          <label className="block mb-1 text-sm text-gray-700">Confirm Password</label>
          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
            className="w-full p-3 border border-gray-300 rounded-lg"
            placeholder="Confirm password"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition"
        >
          Register
        </button>
      </form>
    </div>
  );
};

export default RegisterPage;
