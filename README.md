# CampusConnect – React Student Portal

A responsive student portal built with React, Vite, React Router and Context API for Web Application Development Assignment 03.

## Features
- Dashboard with student statistics and recent records.
- Student directory with live search and status filtering.
- Controlled form to add student records with basic validation.
- Courses catalogue.
- Shared student records through React Context API.
- Public API integration for dashboard announcements, including loading and error states.
- Responsive layout for desktop, tablet and mobile.

## Technologies
- React and JSX
- JavaScript ES6+
- React Router DOM
- React Hooks: `useState`, `useEffect`, `useMemo`, `useContext`
- CSS3 and responsive media queries
- JSONPlaceholder public API: `https://jsonplaceholder.typicode.com/posts?_limit=4`

## Run locally
1. Install Node.js (LTS).
2. Extract or clone this repository.
3. Open a terminal in the project folder.
4. Run `npm install`.
5. Run `npm run dev`.
6. Open the local URL printed by Vite (normally `http://localhost:5173`).

## Create a production build
Run `npm run build`. Vite creates the deployable website in the `dist` folder.

## Deploy
Import the GitHub repository into Vercel or Netlify. Use the build command `npm run build` and output directory `dist`. For a Vite single-page application, configure all routes to serve `index.html` so direct visits to `/students` and `/courses` work.

## Notes
Student records are held in React Context state for this demonstration. They reset when the page is refreshed; a real production portal would connect to a backend database and authentication system. The announcement feed uses JSONPlaceholder, a public testing API.
