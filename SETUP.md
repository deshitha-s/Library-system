# Library Management System - Frontend

A modern React + TypeScript frontend application for managing library books.

## Features

✅ **View Books** - Display all books in a clean table format
✅ **Add Book** - Form to add new books with all required fields
✅ **Edit Book** - Update existing book details
✅ **Delete Book** - Remove books from the library
✅ **Routing** - Navigate between pages using React Router
✅ **Responsive Design** - Beautiful gradient UI with modern styling

## Technology Stack

- **React 19** - UI Framework
- **TypeScript** - Type Safety
- **Vite** - Build Tool
- **Axios** - HTTP Client
- **React Router DOM** - Navigation

## Project Structure

```
src/
├── components/
│   ├── AddBook.tsx      # Form to add new books
│   ├── BookList.tsx     # Display all books in table
│   └── EditBook.tsx     # Form to edit existing books
├── api.ts               # Axios instance and API configuration
├── types.ts             # TypeScript interfaces
├── App.tsx              # Main app with routing
├── App.css              # Application styles
├── index.css            # Global styles
└── main.tsx             # Entry point
```

## Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Backend API running on `http://localhost:8080`

### Installation

1. Navigate to the frontend directory:
```bash
cd Frontend/library-frontend
```

2. Install dependencies:
```bash
npm install
```

### Configuration

The API base URL is configured in `src/api.ts`. By default, it points to:
```typescript
baseURL: "http://localhost:8080/api/books"
```

If your backend runs on a different port, update this URL.

## Running the Application

### Development Mode

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production

Create an optimized production build:
```bash
npm run build
```

### Preview Production Build

Preview the production build locally:
```bash
npm run preview
```

## API Endpoints Used

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Get all books |
| GET | `/:id` | Get book by ID |
| POST | `/` | Add new book |
| PUT | `/:id` | Update book |
| DELETE | `/:id` | Delete book |

## Book Model

```typescript
interface Book {
  id?: string;
  title: string;
  author: string;
  publicationYear: number;
  genre: string;
  shelfLocation: string;
}
```

## Usage Guide

### View All Books
1. Navigate to the home page (`/`)
2. All books are displayed in a table with their details
3. Use **Edit** button to modify a book
4. Use **Delete** button to remove a book

### Add a New Book
1. Click **Add Book** in the navigation menu or the button on home page
2. Fill in all required fields:
   - Title
   - Author
   - Publication Year
   - Genre
   - Shelf Location
3. Click **Add** to save the book

### Edit a Book
1. Click the **Edit** button next to any book in the list
2. Modify the desired fields
3. Click **Update** to save changes

### Delete a Book
1. Click the **Delete** button next to any book
2. The book will be removed immediately

## Styling

The application features:
- Modern gradient background (purple/blue)
- Clean white content cards with shadows
- Responsive table design
- Smooth hover effects and transitions
- Mobile-friendly responsive layout

## Troubleshooting

### CORS Issues
If you encounter CORS errors, ensure your backend has CORS enabled:
```java
@CrossOrigin(origins = "*")
```

### Connection Refused
- Verify the backend is running on port 8080
- Check the API URL in `src/api.ts`

### Build Errors
- Run `npm install` to ensure all dependencies are installed
- Clear the cache: `rm -rf node_modules package-lock.json && npm install`

## Development Tips

- The app uses hot module replacement (HMR) for instant updates
- TypeScript provides type checking at compile time
- React DevTools browser extension is recommended for debugging

## License

This project is part of a Full Stack Lab assignment.
