

// import React, { useState } from 'react';
// import axiosInstance from '../utils/axiosInstance.js';

// const UrlForm = ({ isAuthenticated }) => {
//   const [url, setUrl] = useState('');
//   const [customSlug, setCustomSlug] = useState('');
//   const [error, setError] = useState('');
//   const [shortUrl, setShortUrl] = useState('');
//   const [copied, setCopied] = useState(false);

//   const handleShorten = async () => {
//     setError('');
//     setShortUrl('');
//     setCopied(false);

//     if (!url || !url.startsWith('http')) {
//       setError('Please enter a valid URL');
//       return;
//     }

//     try {
//       const requestBody = {
//         full_url: url,
//         ...(isAuthenticated && customSlug ? { slug: customSlug } : {}),
//       };

//       const res = await axiosInstance.post('/api/create', requestBody);
//       const { short_url } = res.data;
//       if (short_url) {
//         setShortUrl(short_url);
//       } else {
//         setError('Unexpected server response');
//       }
//     } catch (err) {
//       setError(err.response?.data?.message || 'Something went wrong!');
//     }
//   };

//   const handleCopy = async () => {
//     if (shortUrl) {
//       await navigator.clipboard.writeText(shortUrl);
//       setCopied(true);
//       setTimeout(() => setCopied(false), 2000);
//     }
//   };

//   return (
//     <div className="min-h-screen flex justify-center items-center bg-gray-100">
//       <div className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white p-8 rounded-2xl shadow-xl w-[90%] sm:w-[600px]">
//         <h1 className="text-3xl font-bold text-center mb-6">URL Shortener</h1>

//         <input
//           type="text"
//           placeholder="Enter or Paste Your long URL:"
//           value={url}
//           onChange={(e) => setUrl(e.target.value)}
//           className="w-full px-4 py-2 rounded-full text-black mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-300"
//         />

//         {isAuthenticated && (
//           <input
//             type="text"
//             placeholder="Enter a custom URL (optional)"
//             value={customSlug}
//             onChange={(e) => setCustomSlug(e.target.value)}
//             className="w-full px-4 py-2 rounded-full text-black mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-300"
//           />
//         )}

//         <div className="flex justify-center">
//           <button
//             onClick={handleShorten}
//             className="bg-green text-indigo-600 font-semibold px-6 py-2 rounded-full hover:bg-gray-200 transition"
//           >
//             Shorten
//           </button>
//         </div>

//         {shortUrl && (
//           <div className="mt-6 text-center">
//             <p className="text-sm mb-2">Here's your shortened URL:</p>
//             <div className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-2">
//               <a
//                 href={shortUrl}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="text-indigo-600 underline font-medium text-sm"
//               >
//                 {shortUrl}
//               </a>
//               <button
//                 onClick={handleCopy}
//                 className="bg-indigo-500 text-white px-3 py-1 rounded-md text-xs hover:bg-indigo-600"
//               >
//                 {copied ? 'Copied!' : 'Copy'}
//               </button>
//             </div>
//           </div>
//         )}

//         {error && <p className="text-sm text-red-200 mt-4 text-center">{error}</p>}

        
//       </div>
//     </div>
//   );
// };

// export default UrlForm;

import React, { useState } from 'react';
import axiosInstance from '../utils/axiosInstance.js';

const UrlForm = ({ isAuthenticated }) => {
  const [url, setUrl] = useState('');
  const [customSlug, setCustomSlug] = useState('');
  const [customName, setCustomName] = useState('');
  const [error, setError] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [copied, setCopied] = useState(false);

  const handleShorten = async () => {
    setError('');
    setShortUrl('');
    setCopied(false);

    if (!url || !url.startsWith('http')) {
      setError('Please enter a valid URL');
      return;
    }

    try {
      const requestBody = {
        full_url: url,
        ...(isAuthenticated && customSlug ? { slug: customSlug } : {}),
        ...(isAuthenticated && customName ? { customName } : {}),
      };

      const res = await axiosInstance.post('/api/create', requestBody);
      const { short_url } = res.data;
      if (short_url) {
        setShortUrl(short_url);
      } else {
        setError('Unexpected server response');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong!');
    }
  };

  const handleCopy = async () => {
    if (shortUrl) {
      await navigator.clipboard.writeText(shortUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-[80vh] flex justify-center items-center bg-gray-100">
      <div className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white p-8 rounded-2xl shadow-xl w-[90%] sm:w-full max-w-lg">
        <h1 className="text-3xl font-bold text-center mb-6">URL Shortener</h1>

        <input
          type="text"
          placeholder="Enter or Paste Your long URL:"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="w-full px-4 py-2 rounded-full text-black mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-300"
        />

        {isAuthenticated && (
          <>
            <input
              type="text"
              placeholder="Enter a custom slug (optional)"
              value={customSlug}
              onChange={(e) => setCustomSlug(e.target.value)}
              className="w-full px-4 py-2 rounded-full text-black mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-300"
            />
            <input
              type="text"
              placeholder="Enter a custom name (optional)"
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
              className="w-full px-4 py-2 rounded-full text-black mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-300"
            />
          </>
        )}

        <div className="flex justify-center">
          <button
            onClick={handleShorten}
            className="bg-white text-indigo-600 font-semibold px-6 py-2 rounded-full hover:bg-gray-200 transition"
          >
            🚀 Shorten
          </button>
        </div>

        {shortUrl && (
          <div className="mt-6 text-center">
            <p className="text-sm mb-2">Here's your shortened URL:</p>
            <div className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-2">
              <a
                href={shortUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-600 underline font-medium text-sm"
              >
                {shortUrl}
              </a>
              <button
                onClick={handleCopy}
                className="bg-indigo-500 text-white px-3 py-1 rounded-md text-xs hover:bg-indigo-600"
              >
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
          </div>
        )}

        {error && (
          <p className="text-sm text-red-200 mt-4 text-center">{error}</p>
        )}
      </div>
    </div>
  );
};

export default UrlForm;
