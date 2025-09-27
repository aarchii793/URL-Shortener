

// import React, { useState } from 'react';
// import { useNavigate } from '@tanstack/react-router';
// import axiosInstance from '../utils/axiosInstance.js';

// export default function RegisterForm() {
//   const [formData, setFormData] = useState({
//     name: '', email: '', password: '', confirmPassword: ''
//   });
//   const [error, setError] = useState('');
//   const navigate = useNavigate();

//   const handleChange = (e) =>
//     setFormData({ ...formData, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');

//     if (formData.password !== formData.confirmPassword) {
//       setError('Passwords do not match');
//       return;
//     }

//     try {
//       await axiosInstance.post('/api/auth/register', {
//         name: formData.name,
//         email: formData.email,
//         password: formData.password,
//       });
//       alert('Registration successful');
//       navigate({ to: '/auth/login' });
//     } catch (err) {
//       console.error(err);
//       setError('Registration failed');
//     }
//   };

//   return (
//     <div className="bg-white px-10 py-8 rounded-2xl shadow-2xl w-full max-w-sm">
//       <h2 className="text-2xl font-extrabold text-center text-gray-800 mb-6">Registration</h2>
//       <form onSubmit={handleSubmit} className="space-y-5">
//         <div className="relative">
//           <span className="absolute left-3 top-2.5 text-gray-500">👤</span>
//           <input
//             type="text"
//             name="name"
//             placeholder="Enter your name"
//             required
//             className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
//             value={formData.name}
//             onChange={handleChange}
//           />
//         </div>
//         <div className="relative">
//           <span className="absolute left-3 top-2.5 text-gray-500">📧</span>
//           <input
//             type="email"
//             name="email"
//             placeholder="Enter your email"
//             required
//             className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
//             value={formData.email}
//             onChange={handleChange}
//           />
//         </div>
//         <div className="relative">
//           <span className="absolute left-3 top-2.5 text-gray-500">🔒</span>
//           <input
//             type="password"
//             name="password"
//             placeholder="Create a password"
//             required
//             className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
//             value={formData.password}
//             onChange={handleChange}
//           />
//         </div>
//         <div className="relative">
//           <span className="absolute left-3 top-2.5 text-gray-500">🔒</span>
//           <input
//             type="password"
//             name="confirmPassword"
//             placeholder="Confirm password"
//             required
//             className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
//             value={formData.confirmPassword}
//             onChange={handleChange}
//           />
//         </div>

//         {error && <p className="text-red-500 text-sm">{error}</p>}

//         <button
//           type="submit"
//           className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition font-semibold"
//         >
//           Register Now
//         </button>
//       </form>
//     </div>
//   );
// }

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axiosInstance from '../utils/axiosInstance.js';

export default function RegisterForm() {
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', confirmPassword: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    try {
      await axiosInstance.post('/api/auth/register', {
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });
      alert('Registration successful');
      navigate("/auth/login");
    } catch (err) {
      console.error(err);
      setError('Registration failed');
    }
  };

  return (
    <div className="flex items-center justify-center bg-gradient-to-white">
      <div className="bg-white px-10 py-8 rounded-2xl shadow-2xl w-full max-w-sm">
        <h2 className="text-2xl font-extrabold text-center text-gray-800 mb-6">Registration</h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="relative">
            <span className="absolute left-3 top-2.5 text-gray-500">👤</span>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              required
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
              value={formData.name}
              onChange={handleChange}
            />
          </div>
          <div className="relative">
            <span className="absolute left-3 top-2.5 text-gray-500">📧</span>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              required
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
              value={formData.email}
              onChange={handleChange}
            />
          </div>
          <div className="relative">
            <span className="absolute left-3 top-2.5 text-gray-500">🔒</span>
            <input
              type="password"
              name="password"
              placeholder="Create a password"
              required
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
              value={formData.password}
              onChange={handleChange}
            />
          </div>
          <div className="relative">
            <span className="absolute left-3 top-2.5 text-gray-500">🔒</span>
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm password"
              required
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
              value={formData.confirmPassword}
              onChange={handleChange}
            />
          </div>

          <label className="flex items-center text-sm text-gray-600 gap-2">
            <input type="checkbox" className="accent-blue-600" required />
            I accept all terms & conditions
          </label>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition font-semibold"
          >
            Register Now
          </button>
        </form>

        <p className="text-sm text-center mt-4 text-gray-600">
          Already have an account?{' '}
          <Link to="/auth/login" className="text-blue-600 hover:underline">
            Login now
          </Link>
        </p>
      </div>
    </div>
  );
}
