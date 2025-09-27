

// import React, { useEffect, useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';

// export default function Navbar() {
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const token = localStorage.getItem('token');
//     setIsLoggedIn(!!token);
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem('token');
//     setIsLoggedIn(false);
//     navigate('/auth/login');
//   };

import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Cookies  from 'js-cookie';

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  // Helper to get cookie value by name
  const getCookie = (name) => {
    console.log(name, " name ");
    
    const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
    console.log("match ",match ? match[2] : null);
    console.log("accessToken ",document.cookie);
    
    return match ? match[2] : null;
  };

  // useEffect(() => {
  //   const token = getCookie('accessToken');
  //   setIsLoggedIn(!!token);
  //   console.log(token);
    
  // }, []);

  useEffect(() => {
    console.log("new cookie ",Cookies.get('accessToken') )
    console.log("efvhuybdvy all cookie ", Cookies.get() )
  console.log("All cookies:", document.cookie); // will print what's visible
  const token = getCookie('accessToken');
  console.log("Extracted accessToken:", token);
  setIsLoggedIn(!!token);
}, []);


  const handleLogout = () => {
    // Remove the accessToken cookie
    document.cookie = 'accessToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    setIsLoggedIn(false);
    navigate('/auth/login');
  };

  return (
    <nav className="bg-gradient-to-r from-purple-900 to-indigo-900 text-white px-6 sm:px-16 py-4 flex justify-between items-center shadow-md">
      {/* Left: Logo */}
      <Link to="/" className="text-xl font-bold tracking-wide">
        URLShortify
      </Link>

      {/* Right: Navigation Options */}
      <div className="flex gap-6 items-center text-sm sm:text-base font-medium">
        {!isLoggedIn ? (
          <>
            <Link to="/auth/login" className="hover:text-green-300 transition">
              Login
            </Link>
            <Link to="/auth/register" className="hover:text-green-300 transition">
              Register
            </Link>
          </>
        ) : (
          <>
            <Link to="/" className="hover:text-green-300 transition">
              Create URL
            </Link>
            <Link to="/dashboard" className="hover:text-green-300 transition">
              Dashboard
            </Link>
            <button
              onClick={handleLogout}
              className="text-red-300 hover:text-red-500 transition"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
