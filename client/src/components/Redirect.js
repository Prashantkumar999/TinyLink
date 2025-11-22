import React, { useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

function Redirect() {
  const { code } = useParams();
  const hasRedirected = useRef(false); //prevent multiple redirects

  useEffect(() => {
    if (hasRedirected.current) {
      return;
    }

    hasRedirected.current = true;

    const performRedirect = async () => {
      if (!code || !/^[A-Za-z0-9]{6,8}$/.test(code)) {
        window.location.href = '/';
        return;
      }

      const backendUrl = process.env.REACT_APP_API_URL 
        ? process.env.REACT_APP_API_URL.replace('/api', '')
        : 'http://localhost:5000';

      try {
        const response = await fetch(`${backendUrl}/${code}`, {
          method: 'GET',
          redirect: 'manual'
        });

        if (response.status === 302 || response.status === 301) {
          const location = response.headers.get('Location');
          if (location) {
            window.location.href = location;
            return;
          }
        }

        if (response.status === 404) {
          window.location.href = '/';
          return;
        }
      } catch (error) {
      }

      try {
        const linkResponse = await axios.get(`${backendUrl}/api/links/${code}`);
        if (linkResponse.data && linkResponse.data.url) {
          window.location.href = linkResponse.data.url;
        } else {
          window.location.href = '/';
        }
      } catch (error) {
        if (error.response?.status === 404) {
          window.location.href = '/';
        } else {
          window.location.href = '/';
        }
      }
    };

    performRedirect();
  }, [code]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <p className="text-gray-600">Redirecting...</p>
      </div>
    </div>
  );
}

export default Redirect;

