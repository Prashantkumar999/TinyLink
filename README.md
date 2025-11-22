# TinyLink - URL Shortener

A full-stack URL shortener application built with React, Express, Node.js, MongoDB, and Tailwind CSS.

## Features

- Create short links with optional custom codes
- View click statistics for each link
- Delete links
- Search and filter links
- Responsive design
- Health check endpoint

## Tech Stack

- **Frontend**: React, Tailwind CSS
- **Backend**: Express.js, Node.js
- **Database**: MongoDB
- **Routing**: React Router

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)

### Installation

1. Clone the repository
2. Install root dependencies:
   ```bash
   npm install
   ```

3. Install server dependencies:
   ```bash
   cd server
   npm install
   ```

4. Install client dependencies:
   ```bash
   cd ../client
   npm install
   ```

5. Create a `.env` file in the `server` directory:
   ```
   MONGODB_URI=your_mongodb_connection_string
   PORT=5000
   BASE_URL=http://localhost:3000
   ```

### Running the Application

From the root directory:

```bash
npm run dev
```

This will start both the server (port 5000) and client (port 3000).

Or run them separately:

```bash
npm run server
npm run client
```

## API Endpoints

- `POST /api/links` - Create a new link
- `GET /api/links` - Get all links
- `GET /api/links/:code` - Get link by code
- `DELETE /api/links/:code` - Delete a link
- `GET /:code` - Redirect to original URL
- `GET /healthz` - Health check

## Deployment

The application can be deployed to:
- **Frontend**: Vercel, Netlify
- **Backend**: Render, Railway, Heroku
- **Database**: MongoDB Atlas, Neon (Postgres alternative)

Make sure to set environment variables in your hosting platform.

