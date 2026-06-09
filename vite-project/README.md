# React + Vite

React useLocalStorage Hook Lab

Description

This project demonstrates how to create a custom React hook called useLocalStorage.

The hook combines React’s useState and useEffect hooks with the browser’s localStorage API. It automatically saves data to localStorage whenever the state changes and loads the saved data when the application starts.

The example application allows users to toggle between Light Mode and Dark Mode. The selected mode is saved and remains the same even after refreshing the page.

Features

* Custom React Hook (useLocalStorage)
* Uses React useState
* Uses React useEffect
* Saves data to localStorage
* Loads saved data from localStorage
* Dark Mode / Light Mode toggle
* Persists user preference after page refresh

Technologies Used

* React
* JavaScript
* CSS
* localStorage API

Installation

1. Clone the repository:

git clone <repository-url>

2. Navigate to the project folder:

cd <project-folder>

3. Install dependencies:

npm install

4. Start the development server:

npm run dev

Test Cases

Normal Cases

1. Initial application load displays Light Mode.
2. Clicking the Toggle Mode button switches between Light Mode and Dark Mode.
3. Refreshing the page keeps the previously selected mode.

Edge Cases

1. Refreshing the page multiple times preserves the selected mode.
2. Toggling the mode repeatedly updates localStorage correctly.
3. Clearing localStorage resets the application to the default Light Mode setting.

Author