import { Routes, Route, Link } from 'react-router-dom'
import BookList from './components/BookList'
import AddBook from './components/AddBook'
import EditBook from './components/EditBook'
import './App.css'

function App() {
  return (
    <div className="App">
      <nav className="navbar">
        <div className="nav-container">
          <h1 className="logo">Library Manager</h1>
          <div className="nav-links">
            <Link to="/" className="nav-link">📚 Books</Link>
            <Link to="/add" className="nav-link">➕ Add Book</Link>
          </div>
        </div>
      </nav>

      <div className="container">
        <Routes>
          <Route path="/" element={<BookList />} />
          <Route path="/add" element={<AddBook />} />
          <Route path="/edit/:id" element={<EditBook />} />
        </Routes>
      </div>
    </div>
  )
}

export default App