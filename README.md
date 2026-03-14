# MapApp - Interactive Map Project

An interactive map application that allows users to place pins, leave descriptions, and rate locations. Built with the MERN stack (MongoDB, Express, React, Node.js) and React-Leaflet.

<p align="center">
  <img src="./mapapp_screenshot.jpg" alt="MapApp Screenshot" width="920">
</p>

## Features

- **Interactive Map**: View and interact with a worldwide map.
- **User Authentication**: Register and login securely.
- **Pin Management**: Add, edit, and delete your own pins with titles, descriptions, and ratings (0-5 stars).
- **Customizable**: Profile view and user-specific pins management.

## Tech Stack

- **Frontend**: React 18, React-Leaflet, Axios
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)

## Setup and Installation

### Requirements
- Node.js installed
- MongoDB connection string

### Backend

1. Navigate to the root folder:
   ```bash
   cd MapApp
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file based on `.env.example` and add your MongoDB URL:
   ```env
   MONGO_URL=your_mongodb_connection_string
   PORT=8800
   ```
4. Start the backend server:
   ```bash
   npm run dev
   ```

### Frontend

1. Navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `frontend` directory for your API URL:
   ```env
   REACT_APP_API_URL=http://localhost:8800/api
   ```
4. Start the frontend React app:
   ```bash
   npm start
   ```

## Deployment

### Backend
Deploy the project root repository to your service of choice (e.g. Render, Heroku) using the default settings for Node.js apps. It uses `npm start` which runs `node ./backend/index.js`. Add your environment variables in the service dashboard.

### Frontend
Deploy the `frontend` folder to a service like Vercel or Netlify. Provide `REACT_APP_API_URL` pointing to your deployed backend URL.
