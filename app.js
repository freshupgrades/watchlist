// TV Show Watchlist App
class TVShowWatchlist {
    constructor() {
        this.shows = this.loadShows();
        this.currentFilter = 'all';
        this.init();
    }

    init() {
        // Event listeners
        document.getElementById('addShowForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addShow();
        });

        document.getElementById('filterStatus').addEventListener('change', (e) => {
            this.currentFilter = e.target.value;
            this.renderShows();
        });

        // Initial render
        this.renderShows();
    }

    addShow() {
        const title = document.getElementById('showTitle').value.trim();
        const genre = document.getElementById('showGenre').value.trim();
        const seasons = document.getElementById('showSeasons').value;
        const status = document.getElementById('showStatus').value;

        if (!title) {
            alert('Please enter a show title!');
            return;
        }

        const show = {
            id: Date.now(),
            title,
            genre: genre || 'N/A',
            seasons: seasons || 'N/A',
            status,
            addedDate: new Date().toLocaleDateString()
        };

        this.shows.push(show);
        this.saveShows();
        this.renderShows();

        // Reset form
        document.getElementById('addShowForm').reset();
        
        // Show success feedback
        this.showNotification(`"${title}" added to your watchlist!`);
    }

    deleteShow(id) {
        const show = this.shows.find(s => s.id === id);
        if (show && confirm(`Are you sure you want to remove "${show.title}" from your watchlist?`)) {
            this.shows = this.shows.filter(s => s.id !== id);
            this.saveShows();
            this.renderShows();
            this.showNotification(`"${show.title}" removed from your watchlist.`);
        }
    }

    renderShows() {
        const showsList = document.getElementById('showsList');
        
        // Filter shows based on current filter
        let filteredShows = this.shows;
        if (this.currentFilter !== 'all') {
            filteredShows = this.shows.filter(show => show.status === this.currentFilter);
        }

        if (filteredShows.length === 0) {
            showsList.innerHTML = `
                <div class="empty-message">
                    ${this.currentFilter === 'all' 
                        ? '📺 No shows in your watchlist yet. Add one above!' 
                        : `No shows with status "${this.currentFilter}"`}
                </div>
            `;
            return;
        }

        showsList.innerHTML = filteredShows.map(show => `
            <div class="show-card">
                <div class="show-info">
                    <div class="show-title">${this.escapeHtml(show.title)}</div>
                    <div class="show-details">
                        <span>📁 ${this.escapeHtml(show.genre)}</span>
                        <span>📺 ${show.seasons} ${show.seasons === 1 ? 'Season' : 'Seasons'}</span>
                        <span>📅 Added: ${show.addedDate}</span>
                    </div>
                </div>
                <div class="show-actions">
                    <span class="show-status status-${show.status}">
                        ${this.formatStatus(show.status)}
                    </span>
                    <button class="btn-delete" onclick="watchlist.deleteShow(${show.id})">
                        🗑️ Delete
                    </button>
                </div>
            </div>
        `).join('');
    }

    formatStatus(status) {
        return status.split('-').map(word => 
            word.charAt(0).toUpperCase() + word.slice(1)
        ).join(' ');
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    showNotification(message) {
        // Simple notification (you could enhance this with a toast library)
        console.log(message);
    }

    saveShows() {
        localStorage.setItem('tvShows', JSON.stringify(this.shows));
    }

    loadShows() {
        const stored = localStorage.getItem('tvShows');
        return stored ? JSON.parse(stored) : this.getDefaultShows();
    }

    getDefaultShows() {
        // Some sample shows to get started
        return [
            {
                id: 1,
                title: 'Breaking Bad',
                genre: 'Crime Drama',
                seasons: 5,
                status: 'completed',
                addedDate: new Date().toLocaleDateString()
            },
            {
                id: 2,
                title: 'Stranger Things',
                genre: 'Sci-Fi Horror',
                seasons: 4,
                status: 'watching',
                addedDate: new Date().toLocaleDateString()
            },
            {
                id: 3,
                title: 'The Last of Us',
                genre: 'Post-Apocalyptic',
                seasons: 2,
                status: 'plan-to-watch',
                addedDate: new Date().toLocaleDateString()
            }
        ];
    }
}

// Initialize the app
const watchlist = new TVShowWatchlist();
