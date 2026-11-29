# Recipe Book App

A responsive recipe browsing and management application built with **Vanilla JavaScript**, **Tailwind CSS v4**, and [**vanilla-dom-kit**](https://www.npmjs.com/package/vanilla-dom-kit) — a lightweight DOM utility library developed and published by the project author.

The application integrates the [DummyJSON Recipes API](https://dummyjson.com/docs/recipes) to browse, search, add, and delete recipes without reloading the page.

**The application interface is currently in French.**




## Features

- **Browse recipes** — Display recipes with images, names, cuisines, difficulty levels, and preparation times.
- **Search recipes** — Search by keyword with a 400 ms debounce.
- **Server-side pagination** — Retrieve recipes in pages of 12 using API `limit` and `skip` parameters.
- **Add recipes** — Create recipes through a validated form with field-level feedback.
- **Delete recipes** — Remove recipes after user confirmation, with protection against duplicate deletion requests.
- **Loading and error states** — Display loading feedback, handle network and HTTP errors, and provide retry actions for recipe loading.
- **Empty search state** — Display a dedicated message and an action to return to all recipes.
- **Image fallback** — Use a placeholder when a recipe image is missing or fails to load.
- **Request cancellation** — Use `AbortController` to cancel outdated recipe-list and search requests.
- **Responsive interface** — Adapt the recipe layout to mobile and desktop screen sizes.

## Tech Stack

| Technology            | Role                                    |
| --------------------- | --------------------------------------- |
| HTML5                 | Application structure                   |
| Vanilla JavaScript    | Application logic and DOM interactions  |
| Tailwind CSS v4       | Styling and responsive layout           |
| Axios                 | HTTP communication                      |
| DummyJSON Recipes API | Recipe data source                      |
| **vanilla-dom-kit**   | Custom DOM utility library              |
| Vite                  | Development server and production build |
| Vitest                | Unit testing                            |
| jsdom                 | DOM testing environment                 |

## My Own npm Package: vanilla-dom-kit

This project integrates [**vanilla-dom-kit**](https://www.npmjs.com/package/vanilla-dom-kit), a lightweight DOM utility library independently developed and published by the project author.

The goal of the library is to make common DOM operations reusable across Vanilla JavaScript projects without introducing a UI framework or virtual DOM.

### Installation

The package is available on npm:

```bash
npm install vanilla-dom-kit
```

### Integration in this project

The application uses three helpers from the library:

| Helper             | How it is used                                           |
| ------------------ | -------------------------------------------------------- |
| `h()`              | Create recipe cards, images, buttons, and other elements |
| `appendChildren()` | Compose recipe card and empty-state elements             |
| `setChildren()`    | Replace recipe-list contents and update counters         |

Example:

```js
import {
  h,
  appendChildren,
  setChildren,
} from "vanilla-dom-kit";

const card = h("article", {
  className: "recipe-card",
  dataset: {
    recipeId: "1",
  },
});

const title = h("h2", {
  text: "Moroccan Tagine",
});

appendChildren(card, [title]);

setChildren(recipesContainer, [card]);
```

The helpers return and manipulate regular browser DOM elements, so native DOM properties and methods remain available.

**Package:** [vanilla-dom-kit on npm](https://www.npmjs.com/package/vanilla-dom-kit)

**Source code:** [github.com/mndoumghar/vanilla-dom-kit](https://github.com/mndoumghar/vanilla-dom-kit)

This integration demonstrates how a reusable JavaScript library can be developed independently, published as an npm package, and reused in a separate application.

## Getting Started

### Prerequisites

- Node.js
- npm

### 1. Clone the repository

```bash
git clone https://github.com/mndoumghar/recipe-book-app.git
cd recipe-book-app
```

### 2. Install dependencies

```bash
npm install
```

This installs all project dependencies, including `vanilla-dom-kit`.

### 3. Start the development server

```bash
npm run dev
```

Open the local URL displayed by Vite.

## Available Scripts

| Command              | Description                          |
| -------------------- | ------------------------------------ |
| `npm run dev`        | Start the development server         |
| `npm test`           | Run all tests once                   |
| `npm run test:watch` | Run tests in watch mode              |
| `npm run build`      | Create a production build            |
| `npm run preview`    | Preview the production build locally |

## API Integration&#x20;

The application centralizes HTTP communication through a shared Axios instance.

### Axios Configuration

| Setting      | Value                   |
| ------------ | ----------------------- |
| Base URL     | `https://dummyjson.com` |
| Timeout      | 10,000 ms               |
| Content-Type | `application/json`      |

### API Endpoints

| Method | Endpoint          | Purpose                  |
| ------ | ----------------- | ------------------------ |
| GET    | `/recipes`        | Retrieve recipes         |
| GET    | `/recipes/search` | Search recipes           |
| POST   | `/recipes/add`    | Simulate recipe creation |
| DELETE | `/recipes/{id}`   | Simulate recipe deletion |

GET requests use Axios query parameters:

- `limit`: Maximum number of recipes per page (12).
- `skip`: Number of recipes to skip.
- `q`: Search keyword.

The list and search endpoints return recipe data together with pagination metadata such as `total`, `skip`, and `limit`.

### Example: Add Recipe Payload

```json
{
  "name": "Moroccan Chicken Tagine",
  "cuisine": "Moroccan",
  "difficulty": "Medium",
  "prepTimeMinutes": 45
}
```

## Form Validation

The add-recipe form validates input before sending a POST request.

| Field            | Validation Rules                           |
| ---------------- | ------------------------------------------ |
| Name             | Required, between 3 and 60 characters      |
| Cuisine          | Required                                   |
| Difficulty       | Must be Easy, Medium, or Hard              |
| Preparation time | Required integer between 1 and 300 minutes |

Invalid fields display individual error messages. The form prevents invalid submissions and disables the submit button while a request is in progress.

## Error Handling

The application maps common API and network errors to user-friendly French messages.

- **Network errors:** Inform the user when the server cannot be reached.
- **404 responses:** Display a recipe-not-found message.
- **5xx responses:** Display a server-error message.
- **Other HTTP errors:** Display the corresponding HTTP status.
- **Unexpected errors:** Display a generic error message.

Recipe loading errors provide a retry action. Failed recipe deletion preserves the recipe card and restores the delete button.

## Project Architecture

The application follows a modular Vanilla JavaScript structure, separating API communication, UI components, rendering, feature coordination, and utilities.

```text
recipe-book-app/
├── public/
│   └── images/
│       └── recipe-placeholder.svg
├── src/
│   ├── api/
│   │   ├── axiosClient.js
│   │   └── recipes.api.js
│   ├── components/
│   │   ├── recipeCard.js
│   │   └── recipeForm.js
│   ├── features/
│   │   └── recipes/
│   │       └── recipes.controller.js
│   ├── render/
│   │   ├── messages.render.js
│   │   ├── pagination.render.js
│   │   └── recipes.render.js
│   ├── styles/
│   │   └── input.css
│   ├── utils/
│   │   ├── debounce.js
│   │   ├── errors.js
│   │   ├── pagination.js
│   │   ├── throttle.js
│   │   └── validation.js
│   └── main.js
├── tests/
│   ├── recipeCard.test.js
│   ├── recipesController.test.js
│   └── recipesRender.test.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── LICENSE
└── README.md
```

### Main Responsibilities

- **API layer:** Provides recipe API functions using one shared Axios instance.
- **Components:** Creates reusable recipe cards and the recipe form.
- **Feature controller:** Coordinates application state, user interactions, API requests, and rendering.
- **Rendering layer:** Handles recipe lists, counters, pagination, loading messages, and error messages.
- **DOM utility library:** Reuses `vanilla-dom-kit` for element creation and child management.
- **Utilities:** Provides validation, pagination calculations, debounce, throttle, and error mapping.
- **Tests:** Verifies component rendering, list rendering, counters, and recipe deletion behavior.

## Testing

The project uses **Vitest** with **jsdom** for DOM-related unit tests.

Run the test suite:

```bash
npm test
```

### Current Test Suite

The current `main` branch contains **16 tests**:

| Test file                   |  Tests | Coverage                                                      |
| --------------------------- | -----: | ------------------------------------------------------------- |
| `recipeCard.test.js`        |      6 | Recipe card creation, content, images, and delete button      |
| `recipesRender.test.js`     |      7 | Recipe rendering, empty states, reset action, and counters    |
| `recipesController.test.js` |      3 | Delete cancellation, successful deletion, and failed deletion |
| **Total**                   | **16** |                                                               |

### Production Build

Build the application:

```bash
npm run build
```

Preview the generated production build:

```bash
npm run preview
```

## Important: DummyJSON Write Operations

DummyJSON simulates write operations. Adding and deleting recipes do not permanently modify the remote dataset.

- Newly added recipes appear in the current application session.
- Deleted recipes are removed from the current application session.
- Reloading the application restores the original API data.

A persistent backend and database would be required to store recipe changes permanently.

## Author

**Mohamed Ndoumghar**

- GitHub: [@mndoumghar](https://github.com/mndoumghar)
- Custom npm package: [vanilla-dom-kit](https://www.npmjs.com/package/vanilla-dom-kit)
- Library source: [github.com/mndoumghar/vanilla-dom-kit](https://github.com/mndoumghar/vanilla-dom-kit)
