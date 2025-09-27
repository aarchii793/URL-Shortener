

// import React, { useState } from 'react';
// import { useNavigate, Link } from '@tanstack/react-router';
// import axiosInstance from '../utils/axiosInstance.js';
// import {useSelector , useDispatch} from 'react-redux';
// import { login } from '../store/slice/authSlice.js';
// import UrlForm from './UrlForm.jsx';


// export default function LoginForm() {
//   const [formData, setFormData] = useState({ email: '', password: '' });
//   const navigate = useNavigate();
//   const auth = useSelector((state)=> state.auth);
//   const dispatch = useDispatch()

//   const handleChange = (e) =>
//     setFormData({ ...formData, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await axiosInstance.post('/api/auth/login', formData);
//       dispatch(login(res.user))
//       alert('Login successful');
//       navigate(  '/url-form' );
//     } catch (error) {
//       console.error(error);
//       alert('Login failed!');
//     }
//   };

//   return (
//     <div className="bg-white px-10 py-8 rounded-2xl shadow-2xl w-full max-w-sm">
//       <h2 className="text-2xl font-extrabold text-center text-gray-800 mb-6">Login</h2>
//       <form onSubmit={handleSubmit} className="space-y-5">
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
//             placeholder="Enter your password"
//             required
//             className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
//             value={formData.password}
//             onChange={handleChange}
//           />
//         </div>
//         <button
//           type="submit"
//           className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition font-semibold"
//         >
//           Login Now
//         </button>
//       </form>
//     </div>
//   );
// }

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axiosInstance from '../utils/axiosInstance.js';
import { useSelector, useDispatch } from 'react-redux';
import { login } from '../store/slice/authSlice.js';

export default function LoginForm() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axiosInstance.post('/api/auth/login', formData);
      dispatch(login(res.user));
      alert('Login successful');
      navigate('/dashboard');
      
      
    } catch (error) {
      console.error(error);
      alert('Login failed!');
    }
  };

  return (
    <div className=" flex items-center justify-center bg-gradient-to-white ">
      <div className="bg-white px-10 py-8 rounded-2xl shadow-2xl w-full max-w-lg">
        <h2 className="text-2xl font-extrabold text-center text-gray-800 mb-6">
          Login
        </h2>
        <form onSubmit={handleSubmit} className="space-y-5">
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
              placeholder="Enter your password"
              required
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          <div className="text-sm text-right">
            <a href="#" className="text-blue-600 hover:underline">
              Forgot password?
            </a>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition font-semibold"
          >
            Login Now
          </button>
        </form>

        <p className="text-sm text-center mt-4 text-gray-600">
          Don’t have an account?{' '}
          <Link to="/auth/register" className="text-blue-600 hover:underline">
            Signup now
          </Link>
        </p>
      </div>
    </div>
  );
}
