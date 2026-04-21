# Gift Shop Phase 1

Simple MERN-based gift shop with products from MongoDB and a React + Vite frontend.

## Getting started

### Backend

1. Go to the `server` folder.
2. Create a real `.env` file based on `.env.example` and put your MongoDB Atlas URI in `MONGO_URI`.
3. Install dependencies (already done if you ran the setup):
   - `npm install`
4. Start the server:
   - `npm run dev`

Server runs on port **5000** by default.

### Frontend

1. Go to the `client` folder.
2. Install dependencies (already done if you ran the setup):
   - `npm install`
3. Create a `.env` file (optional) to override API base:
   - `VITE_API_BASE_URL=http://localhost:5000/api`
4. Start the app:
   - `npm run dev`

Frontend runs on port **5173** by default.

