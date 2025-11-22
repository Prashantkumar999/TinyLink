import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getLinkByCode } from '../api/links';

function Stats() {
  const { code } = useParams();
  const navigate = useNavigate();
  const [link, setLink] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchLink();
  }, [code]);

  const fetchLink = async () => {
    try {
      setLoading(true);
      const data = await getLinkByCode(code);
      setLink(data);
    } catch (err) {
      if (err.response?.status === 404) {
        setError('Link not found');
      } else {
        setError('Failed to load link statistics');
      }
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date) => {
    if (!date) return 'Never';
    return new Date(date).toLocaleString();
  };

  const shortUrl = `${window.location.origin}/${code}`;

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="text-center py-8">
          <p className="text-gray-500">Loading statistics...</p>
        </div>
      </div>
    );
  }

  if (error || !link) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="text-center py-8">
            <p className="text-red-600 mb-4">{error || 'Link not found'}</p>
            <button
              onClick={() => navigate('/')}
              className="bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <header className="mb-8">
        <button
          onClick={() => navigate('/')}
          className="text-blue-600 hover:text-blue-800 mb-4 inline-block"
        >
          ← Back to Dashboard
        </button>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Link Statistics</h1>
        <p className="text-gray-600">Detailed analytics for your short link</p>
      </header>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-2xl font-semibold mb-4">Link Details</h2>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Short Code
            </label>
            <div className="flex items-center space-x-2">
              <p className="text-lg font-mono text-blue-600">{link.code}</p>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(shortUrl);
                  alert('Link copied to clipboard!');
                }}
                className="text-sm text-gray-500 hover:text-gray-700"
              >
                📋 Copy
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Short URL
            </label>
            <p className="text-lg text-gray-900 break-all">{shortUrl}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Target URL
            </label>
            <p className="text-lg text-gray-900 break-all">{link.url}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Created At
            </label>
            <p className="text-lg text-gray-900">{formatDate(link.createdAt)}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-semibold mb-4">Click Statistics</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-blue-50 rounded-lg p-6">
            <div className="text-sm font-medium text-blue-600 mb-1">Total Clicks</div>
            <div className="text-4xl font-bold text-blue-900">{link.clicks}</div>
          </div>

          <div className="bg-green-50 rounded-lg p-6">
            <div className="text-sm font-medium text-green-600 mb-1">Last Clicked</div>
            <div className="text-lg font-semibold text-green-900">
              {formatDate(link.lastClicked)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Stats;

