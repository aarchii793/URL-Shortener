import React, { useEffect, useState } from 'react';
import axiosInstance from '../utils/axiosInstance.js';

const userUrls = () => {
  const [urls, setUrls] = useState([]);
  const [copiedSlug, setCopiedSlug] = useState('');

  useEffect(() => {
    const fetchUrls = async () => {
      try {
        const res = await axiosInstance.get('/api/user/urls'); 
        setUrls(res.data.urls || []);
      } catch (err) {
        console.error('Failed to fetch URLs:', err);
      }
    };

    fetchUrls();
  }, []);

  const handleCopy = async (shortUrl, slug) => {
    await navigator.clipboard.writeText(shortUrl);
    setCopiedSlug(slug);
    setTimeout(() => setCopiedSlug(''), 2000);
  };
// if(!urls.urls || urls.urls.length === 0) 
  return (
    <div className="max-w-5xl mx-auto p-6 mt-10 bg-white shadow-md rounded-xl">
      <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">My Shortened URLs</h2>

      {urls.length === 0 ? (
        <p className="text-center text-gray-500">No URLs created yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 text-left">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-gray-600 text-sm">Full URL</th>
                <th className="px-4 py-3 text-gray-600 text-sm">Short URL</th>
                <th className="px-4 py-3 text-gray-600 text-sm">Clicks</th>
                <th className="px-4 py-3 text-gray-600 text-sm">Copy</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {urls.map((url) => (
                <tr key={url._id}>
                  <td className="px-4 py-2 max-w-sm truncate text-blue-700 underline">
                    <a href={url.full_url} target="_blank" rel="noopener noreferrer">
                      {url.full_url}
                    </a>
                  </td>
                  <td className="px-4 py-2 text-indigo-600">
                    <a href={url.short_url} target="_blank" rel="noopener noreferrer">
                      {url.short_url}
                    </a>
                  </td>
                  <td className="px-4 py-2 text-center">{url.clicks}</td>
                  <td className="px-4 py-2">
                    <button
                      onClick={() => handleCopy(url.short_url, url.slug)}
                      className="bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700 text-sm"
                    >
                      {copiedSlug === url.slug ? 'Copied!' : 'Copy'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default userUrls;
