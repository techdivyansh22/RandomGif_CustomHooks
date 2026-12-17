# RandomGif_CustomHooks
A React-based Random GIF Generator that uses the GIPHY API to fetch random and tag-based GIFs. Built with React.js, Tailwind CSS, and Axios, featuring reusable custom hooks for API handling, state management, and loading animations.

#Features

- **Random GIF Generation:** Generate random GIFs with a single click.
- **Tag-Based GIF Generation:** Search and generate GIFs using custom keywords or categories.
- **Custom React Hook:** Implements a reusable `useGif` hook to handle API requests and GIF-related logic.
- **Loading Spinner:** Displays a loading animation while fetching GIFs.
- **API Integration:** Uses Axios to communicate with the GIPHY API.
- **Responsive UI:** Styled using Tailwind CSS.

#Tech Stack

- React.js
- JavaScript (ES6+)
- Tailwind CSS
- Axios
- GIPHY API
- HTML5
- CSS3

#Custom React Hook

This project uses a custom hook called `useGif` to separate API logic from UI components and promote code reusability.

The `useGif` hook handles:
- Fetching random GIFs from the GIPHY API.
- Fetching GIFs based on user-provided tags.
- Managing GIF data and loading states using `useState`.
- Fetching an initial GIF using `useEffect`.
- Making asynchronous API requests using Axios.

Example usage:

```jsx
const { gif, loading, fetchData } = useGif();
```

For tag-based GIF generation:

```jsx
const { gif, loading, fetchData } = useGif(tag);
```

#Project Structure

random-gif-generator/
│
├── public/
├── src/
│   ├── components/
│   │   ├── Random.js
│   │   ├── Tag.js
│   │   └── Spinner.js
│   │
│   ├── hooks/
│   │   └── useGif.js
│   │
│   ├── App.jsx
│   ├── index.js
│   └── index.css
│
├── .env
├── .gitignore
├── package.json
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/YOUR-USERNAME/random-gif-generator.git
```

### 2. Navigate to the project directory

```bash
cd random-gif-generator
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure GIPHY API Key

- Visit [GIPHY Developers](https://developers.giphy.com/) and get an API key.
- Create a `.env` file in the root directory.
- Add your API key:

```env
REACT_APP_GIPHY_API_KEY=your_api_key_here
```

### 5. Run the application

```bash
npm start
```

Open your browser at `http://localhost:3000`.

#API Integration

This project uses the [GIPHY API](https://developers.giphy.com/) to retrieve random GIFs and tag-based GIF results.

#Key Learning Outcomes

- Understanding React functional components and hooks.
- Creating reusable custom React hooks.
- Managing component state with `useState`.
- Handling side effects with `useEffect`.
- Fetching API data using Axios.
- Working with asynchronous JavaScript.
- Building reusable and maintainable UI components.
- Styling applications with Tailwind CSS.


**Developed as a React.js learning project.**
