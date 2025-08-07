# Movie App - React Version

A React-based movie search application using The Movie Database (TMDB) API.

## Features

- Browse popular movies
- Search for movies by title
- View movie ratings with color-coded indicators
- Hover to see movie overview
- Responsive design

## Project Structure

```
movie-app-react/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Movie.js
│   │   └── SearchForm.js
│   ├── App.js
│   ├── App.css
│   └── index.js
├── package.json
└── README.md
```

## Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Components

- **App.js**: Main component that manages state and API calls
- **SearchForm.js**: Handles search input and form submission
- **Movie.js**: Individual movie card component with poster, title, rating, and overview

## API

This app uses The Movie Database (TMDB) API to fetch movie data. The API key is included for demonstration purposes.

## Available Scripts

- `npm start`: Runs the app in development mode
- `npm build`: Builds the app for production
- `npm test`: Launches the test runner
- `npm eject`: Removes the single build dependency

## Rating Color System

- Green: Rating ≥ 8.0
- Orange: Rating ≥ 5.0
- Red: Rating < 5.0