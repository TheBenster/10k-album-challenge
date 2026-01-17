# Music Listening Dashboard

A minimal, dark-themed dashboard to track your album listening history and statistics.

## Features

- **Total Albums Listened**: Automatic count of all albums you've tracked
- **Albums Remaining**: Editable counter for albums you still want to listen to
- **Listening History**: Add albums with title, artist, genre, and date listened
- **Genre Breakdown**: Visual breakdown of genres you've listened to
- **Daily Listening Trend**: Chart showing albums listened per day with average calculation
- **LocalStorage Persistence**: All your data is saved locally in your browser

## Tech Stack

- **Vite**: Build tool
- **React**: UI framework
- **Tailwind CSS**: Styling
- **Recharts**: Data visualization
- **LocalStorage**: Data persistence

## Getting Started

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

## Usage

1. **Add Albums**: Use the form in the Listening History section to add albums you've listened to
2. **Set Albums Remaining**: Click the number in the "Albums Remaining" card to edit
3. **Remove Albums**: Hover over an album in the history and click the × button
4. **View Stats**: All statistics update automatically as you add/remove albums

## Customization

### Colors
The main color scheme uses `#212121` and dark grays. To customize, edit:
- `tailwind.config.js` for the primary color
- `src/index.css` for background colors

### Adding Album Covers
Replace the "IMG" placeholder in `src/components/ListeningHistory.jsx` by:
1. Adding an `imageUrl` field to the album object
2. Replacing the placeholder div with: `<img src={album.imageUrl} alt={album.title} className="w-12 h-12 rounded object-cover" />`

## Data Storage

All data is stored in your browser's LocalStorage under these keys:
- `listeningHistory`: Array of album objects
- `albumsLeft`: Number of albums remaining

To export your data, open browser console and run:
```javascript
console.log(localStorage.getItem('listeningHistory'))
```
