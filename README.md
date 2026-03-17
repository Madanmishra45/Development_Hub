# Personal API Hub (Developer Dashboard)

A beautiful, centralized, and interactive developer dashboard designed to aggregate data and metrics from multiple platforms into a single interface. Built with a decoupled architecture featuring a sleek React frontend and a robust Django REST backend.

## ✨ Features & Integrations

The dashboard provides real-time data and interactions across several key widgets:

- **GitHub Integration**: Tracks coding activity, displaying metrics like weekly commits, total repositories, active pull requests, and a contribution heatmap.
- **Spotify Integration**: View currently playing or recently played tracks with album art. Includes full **playback controls** (play, pause, skip) and listening statistics directly within the dashboard.
- **Weather Widget**: Dynamic weather updates based on location, showing temperature, conditions, humidity, and wind speed.
- **Twitter (X) Feed**: Displays recent social media activity and latest tweets.
- **Productivity Score**: An aggregated metric visualized with a circular chart, combining data from GitHub commits, API requests, and Spotify listening time.
- **Recent Activity Feed**: A unified timeline logging events across all connected services (e.g., "Merged pull request," "Paused Spotify playback").

## 🛠️ Tech Stack

### Frontend (Client-Side)
- **React 18**: Core UI library.
- **Vite**: Ultra-fast build tool and development server.
- **Tailwind CSS**: Utility-first CSS framework for rapid, responsive styling.
- **Recharts**: For rendering data visualizations and the productivity score chart.
- **Axios**: Handling asynchronous API requests to the backend.
- **Lucide React**: Lightweight SVG icons used throughout the UI.

### Backend (Server-Side)
- **Python / Django >=6.0.3**: High-level web framework for routing and core logic.
- **Django REST Framework (DRF)**: For building the RESTful APIs consumed by the frontend.
- **django-cors-headers**: Manages Cross-Origin Resource Sharing for the React development server.
- **Spotipy**: Python library for seamless Spotify Web API integration via OAuth.
- **python-dotenv**: Secure environment variable management for API keys and secrets.

## 🚀 Getting Started

Follow these steps to set up the project locally.

### Prerequisites
- Node.js (for the frontend)
- Python 3.8+ (for the backend)
- Spotify Developer Account (for API credentials)
- GitHub Personal Access Token (for API credentials)

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   # On Windows:
   venv\Scripts\activate
   # On macOS/Linux:
   source venv/bin/activate
   ```
3. Install the required Python packages:
   ```bash
   pip install -r requirements.txt
   ```
4. Configure Environment Variables:
   Create a `.env` file in the `backend` directory (you can copy `.env.example` if available) and add your keys:
   ```env
   SPOTIPY_CLIENT_ID=your_spotify_client_id
   SPOTIPY_CLIENT_SECRET=your_spotify_client_secret
   SPOTIPY_REDIRECT_URI=http://localhost:8000/api/spotify/callback
   GITHUB_TOKEN=your_github_token
   # Add other required API keys here
   ```
5. Run migrations and start the Django server:
   ```bash
   python manage.py migrate
   python manage.py runserver
   ```
   The backend API will be available at `http://localhost:8000`.

### Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install the Node dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   The frontend will be available at usually `http://localhost:5173`.

## 📂 Project Structure

```text
personal-developer-hub/
├── backend/                  # Django REST API
│   ├── api/                  # Core API views and URL configurations (Spotify, GitHub, etc.)
│   ├── personal_api_hub/     # Django project settings
│   ├── requirements.txt      # Python dependencies
│   └── manage.py             # Django CLI
└── frontend/                 # React UI
    ├── src/
    │   ├── components/       # Reusable UI widgets and layout (Dashboard.jsx)
    │   ├── services/         # Axios API configuration (api.js)
    │   ├── App.jsx           # Main React component and routing
    │   └── main.jsx          # React entry point
    ├── package.json          # Node dependencies and scripts
    └── tailwind.config.js    # Tailwind CSS configuration
```
