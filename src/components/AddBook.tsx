import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import type { Book } from '../types'

const API_BASE_URL = 'http://localhost:3000/api'

const AddBook: React.FC = () => {
  const navigate = useNavigate()
  const [book, setBook] = useState<Omit<Book, 'id'>>({
    title: '',
    author: '',
    publicationYear: new Date().getFullYear(),
    genre: '',
    copiesAvailable: 1,
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setBook(prev => ({
      ...prev,
      [name]: name === 'publicationYear' || name === 'copiesAvailable' 
        ? parseInt(value) 
        : value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validation
    if (!book.title || !book.author || !book.genre) {
      alert('Please fill in all required fields')
      return
    }

    try {
      await axios.post(`${API_BASE_URL}/books`, book)
      navigate('/')
    } catch (error) {
      console.error('Failed to add book:', error)
      alert('Failed to add book. Please try again.')
    }
  }

  const currentYear = new Date().getFullYear()

  return (
    <div className="form-container">
      <h2>Add Book</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Title *</label>
          <input
            type="text"
            id="title"
            name="title"
            value={book.title}
            onChange={handleChange}
            required
            placeholder="Enter book title"
          />
        </div>

        <div className="form-group">
          <label htmlFor="author">Author *</label>
          <input
            type="text"
            id="author"
            name="author"
            value={book.author}
            onChange={handleChange}
            required
            placeholder="Enter author name"
          />
        </div>

        <div className="form-group">
          <label htmlFor="publicationYear">Publication Year</label>
          <input
            type="number"
            id="publicationYear"
            name="publicationYear"
            value={book.publicationYear}
            onChange={handleChange}
            min="1000"
            max={currentYear}
          />
        </div>

        <div className="form-group">
          <label htmlFor="genre">Genre *</label>
          <input
            type="text"
            id="genre"
            name="genre"
            value={book.genre}
            onChange={handleChange}
            required
            placeholder="Enter genre"
          />
        </div>

        <div className="form-group">
          <label htmlFor="copiesAvailable">Copies Available</label>
          <input
            type="number"
            id="copiesAvailable"
            name="copiesAvailable"
            value={book.copiesAvailable}
            onChange={handleChange}
            min="1"
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-submit">
            Add Book
          </button>
          <button 
            type="button" 
            onClick={() => navigate('/')}
            className="btn-cancel"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

export default AddBook