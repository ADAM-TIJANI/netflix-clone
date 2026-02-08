# Netflix Clone

A Netflix-style streaming platform UI built with React and Vite. This application fetches real movie data from The Movie Database (TMDB) API and displays it in a responsive, Netflix-inspired interface.

## Features

- 🎬 Netflix-style UI with dark theme
- 🎭 Dynamic hero banner with trending movies
- 🎞️ Movie carousels for different categories
- 🔍 Search functionality
- 📱 Fully responsive design
- ⚡ Fast loading with lazy image loading
- 🖱️ Smooth hover effects and animations

## Demo

![Netflix Clone Demo](demo.gif)

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- TMDB API Key

## Getting Started

### 1. Get TMDB API Key

1. Visit [The Movie Database (TMDB)](https://www.themoviedb.org)
2. Create a free account
3. Go to Settings → API
4. Request an API key (v3 auth)
5. Copy your API key

### 2. Setup the Project

```bash
# Clone the repository
git clone <your-repo-url>
cd netflix-clone

# Install dependencies
npm install

# Add your TMDB API key
# Edit src/services/api.js and replace 'YOUR_TMDB_API_KEY' with your actual API key
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view the app.

### 4. Build for Production

```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── Banner.jsx          # Hero banner component
│   ├── MovieCard.jsx       # Individual movie card
│   ├── MovieRow.jsx        # Movie carousel row
│   └── Navbar.jsx          # Navigation bar
├── services/
│   └── api.js             # TMDB API service
├── hooks/
│   └── useFetch.js        # Custom fetch hook
├── App.jsx                # Main app component
└── index.css             # Global styles
```

## API Endpoints Used

- `/trending/movie/week` - Trending movies
- `/discover/tv?with_networks=213` - Netflix originals
- `/movie/top_rated` - Top rated movies
- `/discover/movie?with_genres=28` - Action movies
- `/discover/movie?with_genres=35` - Comedy movies
- `/discover/movie?with_genres=27` - Horror movies
- `/discover/movie?with_genres=10749` - Romance movies
- `/discover/movie?with_genres=99` - Documentaries

## Technologies Used

- **React** - Frontend library
- **Vite** - Build tool
- **Axios** - HTTP client
- **TMDB API** - Movie data source
- **CSS3** - Styling and animations

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Sign up at [Vercel](https://vercel.com)
3. Import your repository
4. Add environment variable `VITE_TMDB_API_KEY` with your API key
5. Deploy!

### Deploy to Netlify

1. Build your project: `npm run build`
2. Drag and drop the `dist` folder to [Netlify](https://netlify.com)
3. Set environment variables in Netlify dashboard

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [The Movie Database (TMDB)](https://www.themoviedb.org) for the API
- Netflix for the UI inspiration
- React and Vite communities
