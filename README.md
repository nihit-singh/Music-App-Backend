# Music App Backend

A Node.js & Express backend application for the Music App.

## Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed.

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure Environment Variables**:
   Create a `.env` file in the root directory and define the following variables (you can copy `.env.example` as a starting point):
   ```env
   MONGO_URL=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
   ```

3. **Run the Application**:
   - For development (with hot-reloading):
     ```bash
     npm run dev
     ```
   - For production:
     ```bash
     npm start
     ```
