// components/BookList.tsx
import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import type { Book } from '../types'

const API_BASE_URL = 'http://localhost:3000/api'

// Mock data for testing
const mockBooks: Book[] = [
  {
    id: 1,
    title: 'Introduction to Algorithms',
    author: 'Thomas H. Cormen',
    publicationYear: 2009,
    genre: 'Cyber Security',
    copiesAvailable: 5,
    shelfLocation: 'A-3'
  },
  {
    id: 2,
    title: 'The Pragmatic Programmer',
    author: 'Andrew Hunt',
    publicationYear: 1999,
    genre: 'Software Development',
    copiesAvailable: 10,
    shelfLocation: 'B-2'
  },
  {
    id: 3,
    title: 'Clean Code',
    author: 'Robert C. Martin',
    publicationYear: 2008,
    genre: 'Software Development',
    copiesAvailable: 3,
    shelfLocation: 'C-1'
  }
]

const BookList: React.FC = () => {
  const [books, setBooks] = useState<Book[]>([])
  const [loading, setLoading] = useState(true)
  const [useMockData, setUseMockData] = useState(false)

  useEffect(() => {
    fetchBooks()
  }, [])

  const fetchBooks = async () => {
    try {
      // Try to fetch from real API first
      const response = await axios.get(`${API_BASE_URL}/books`, {
        timeout: 5000 // 5 second timeout
      })
      setBooks(response.data.data || response.data)
      setLoading(false)
      setUseMockData(false)
    } catch (err) {
      console.log('Backend not available, using mock data')
      // If API fails, use mock data
      setBooks(mockBooks)
      setLoading(false)
      setUseMockData(true)
    }
  }

  const deleteBook = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        if (useMockData) {
          // Mock delete operation
          setBooks(books.filter(book => book.id !== id))
          alert('Book deleted (mock operation)')
        } else {
          await axios.delete(`${API_BASE_URL}/books/${id}`)
          fetchBooks()
        }
      } catch (err) {
        console.error('Failed to delete book:', err)
        alert('Failed to delete book. Please try again.')
      }
    }
  }

  if (loading) return <div className="loading">Loading books...</div>

  return (
    <div className="book-list">
      <div className="book-list-header">
        <h2>📚 Library — Book List</h2>
        <div className="header-actions">
          <Link to="/add" className="btn-primary">
            ➕ Add New Book
          </Link>
        </div>
      </div>
      
      
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>Year</th>
              <th>Genre</th>
              <th>Copies</th>
              <th>Shelf</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {books.map((book) => (
              <tr key={book.id}>
                <td>{book.title}</td>
                <td>{book.author}</td>
                <td>{book.publicationYear}</td>
                <td>{book.genre}</td>
                <td>{book.copiesAvailable}</td>
                <td>{book.shelfLocation || 'N/A'}</td>
                <td className="actions">
                  <Link to={`/edit/${book.id}`} className="btn-edit" title="Edit this book">
                    ✏️ Edit
                  </Link>
                  <button 
                    onClick={() => book.id && deleteBook(book.id)}
                    className="btn-delete"
                    title="Delete this book"
                  >
                    🗑️ Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {books.length === 0 && !loading && (
        <div className="no-books">
          <p>No books found. Add some books using the "Add New Book" button above.</p>
        </div>
      )}
    </div>
  )
}

export default BookList