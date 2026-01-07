<h1 align="center" >🎬 Fynex - Movie Search App </h1>
<p align="center">A movie browsing platform built using the TMDB API to explore trending and popular movies, view details, and watch trailers.</p>

---

### 🚀 Preview
<video src="/demo/Fynex — Mozilla Firefox 2025-12-21 00-41-05(1).gif">
[![Live Preview](https://img.shields.io/badge/Live%20Preview-Visit-black?style=for-the-badge&logo=vercel)](https://fynex-delta.vercel.app/)

---

### ✨ Features

- Users can browse Trending, Popular, Upcoming movies
- Good looking hero section with daily trending movie
- Get details page with backdrop image
- Watch official YouTube trailers directly from the app
- Users get movie suggestions while looking for a specific movie

---

### 🛠️ Tech used

- pnpm
- React
- react-router-dom
- TypeScript
- TMDB API
- Axios
- Zustand
- Tailwind CSS
- Framer-Motion
---

### ⚙️ How it works

- Fetch daily **Trending** , **Upcoming** movie from TMDB movie endpoint
- Store Resuts in global store that is made using Zustand
- Render different types of category using fetched data
- Clicking a movie card navigates the user to the details page using the movie ID.
- On Details page and hero section the **`Watch Trailer`** component fetches video details from **TMDB Video Endpoint** and sets the YouTube URL

---

### 🔐 Environment Variables

- Used TMDB API key for in `.env` file <br> `Example:  VITE_TMDB_API_KEY=your_api_key_here`

---

### 📚 What I Learned

- How to work with third party API
- Implemented `debouncing` feature
- Learned Working with `variants` and `AnimatePresence` in Framer-motion
- Strengthened my `react-router-dom` concepts
---
### 🧠 Challenges I Faced

- Working with multiple TMDB endpoints and their response structures
- Filtering the correct YouTube video ID from the TMDB video API results
- Managing global movie data efficiently using Zustand

---
### 🚧 Future Improvements
- Pagination for infinite scroling
- Better Error handling

