# TV Show Watchlist

A simple web application to manage your TV show watchlist.

## Features

- ✅ **Add TV Shows** - Add shows with title, genre, seasons, and status
- 📋 **List All Shows** - View all your TV shows in a clean, organized interface
- 🔍 **Filter by Status** - Filter shows by watching status (Watching, Completed, Plan to Watch)
- 🗑️ **Delete Shows** - Remove shows from your watchlist
- 💾 **Persistent Storage** - Your watchlist is saved in browser localStorage
- 🐳 **Docker Support** - Run the app in a container with nginx

## Getting Started

### Option 1: Docker (Recommended)

**Using Docker Compose:**
```bash
docker-compose up -d
```

**Using Docker directly:**
```bash
# Build the image
docker build -t tv-watchlist .

# Run the container
docker run -d -p 8080:80 --name tv-watchlist tv-watchlist
```

Then open your browser to `http://localhost:8080`

**Docker Commands:**
```bash
# Stop the container
docker-compose down
# or
docker stop tv-watchlist

# View logs
docker-compose logs -f
# or
docker logs -f tv-watchlist

# Rebuild after changes
docker-compose up -d --build
```

### Option 2: Open Directly
Simply open `index.html` in your web browser.

### Option 3: Use a Local Server
For a better development experience:

```bash
# Using Python 3
python -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js (requires 'http-server' package)
npx http-server
```

Then open your browser to `http://localhost:8000`

## Usage

1. **Add a Show**: Fill in the form with show details and click "Add Show"
2. **View Shows**: All your shows appear in the "My Shows" section
3. **Filter Shows**: Use the filter dropdown to view shows by status
4. **Delete Shows**: Click the delete button on any show card to remove it

## File Structure

```
watchlist/
├── index.html          # Main HTML structure
├── style.css           # Styling and responsive design
├── app.js              # Application logic and functionality
├── Dockerfile          # Docker image configuration
├── docker-compose.yml  # Docker Compose configuration
├── nginx.conf          # Nginx web server configuration
├── .dockerignore       # Files to exclude from Docker image
└── README.md           # This file
```

## Technologies Used

- HTML5
- CSS3 (with Flexbox/Grid)
- Vanilla JavaScript (ES6+)
- LocalStorage API

## Browser Compatibility

Works on all modern browsers that support:
- ES6+ JavaScript
- LocalStorage
- CSS Grid and Flexbox

Enjoy tracking your TV shows! 📺
