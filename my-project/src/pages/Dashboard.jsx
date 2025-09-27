//  import React from 'react'
//  import UrlForm from '../components/UrlForm';
//  import userUrls from '../components/userUrls';
 
//  const Dashboard = () => {
//    return (
//     <div className="flex items-center justify-center min-h-screen bg-gray-50">
//       <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
//         <h1 className="text-2xl font-bold text-center mb-6 text-black">
//           URL Shortener
//         </h1>
        
//         <userUrls />
//       </div>
//     </div>
//   );
//  }
 
//  export default Dashboard

import React, { useEffect, useState } from 'react';
import axiosInstance from '../utils/axiosInstance.js';

export default function Dashboard() {
  const [urls, setUrls] = useState([]);
  const [error, setError] = useState('');
  const [copiedSlug, setCopiedSlug] = useState(null);

  const fetchUrls = async () => {
    try {
      const res = await axiosInstance.get('/api/user/urls'); // backend should return all user URLs
      setUrls(res.data.urls || []);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch URLs');
    }
  };

  const handleCopy = async (shortUrl, slug) => {
    await navigator.clipboard.writeText(shortUrl);
    setCopiedSlug(slug);
    setTimeout(() => setCopiedSlug(null), 2000);
  };

  useEffect(() => {
    fetchUrls();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
        📋 Your Shortened URLs
      </h1>

      {error && (
        <p className="text-red-500 text-center mb-6">{error}</p>
      )}

      <div className="max-w-5xl mx-auto grid gap-6">
        {urls.length === 0 ? (
          <p className="text-center text-gray-600">You haven't created any URLs yet.</p>
        ) : (
          urls.map((url, index) => (
            <div
              key={url._id || index}
              className="bg-white rounded-xl p-5 shadow-md flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
            >
              <div className="flex-1">
                <p className="text-sm text-gray-500">Original URL:</p>
                <a
                  href={url.full_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline break-all"
                >
                  {url.full_url}
                </a>

                <p className="text-sm text-gray-500 mt-2">Short URL:</p>
                <div className="flex items-center gap-3">
                  <a
                    href={url.short_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-600 font-medium hover:underline"
                  >
                    {url.short_url}
                  </a>
                  <button
                    onClick={() => handleCopy(url.short_url, url.slug)}
                    className="text-xs bg-indigo-500 text-white px-3 py-1 rounded-md hover:bg-indigo-600 transition"
                  >
                    {copiedSlug === url.slug ? 'Copied!' : 'Copy'}
                  </button>
                </div>

                {url.customName && (
                  <p className="text-sm mt-1 text-gray-500 italic">Name: {url.customName}</p>
                )}
              </div>

              {url.clicks != null && (
                <div className="text-center sm:text-right text-sm text-gray-600">
                  <p>Clicks</p>
                  <p className="text-lg font-semibold">{url.clicks}</p>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
