import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import type { Book } from '../types'

const API_BASE_URL = 'http://localhost:3000/api'

const EditBook: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [book, setBook] = useState<Book>({
    title: '',
    author: '',
    publicationYear: new Date().getFullYear(),
    genre: '',
    copiesAvailable: 1,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (id) {
      fetchBook(parseInt(id))
    }
  }, [id])

  const fetchBook = async (bookId: number) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/books/${bookId}`)
      setBook(response.data.data || response.data)
      setLoading(false)
    } catch (error) {
      console.error('Failed to fetch book:', error)
      setLoading(false)
    }
  }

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
    
    if (!book.title || !book.author || !book.genre) {
      alert('Please fill in all required fields')
      return
    }

    try {
      await axios.put(`${API_BASE_URL}/books/${id}`, book)
      navigate('/')
    } catch (error) {
      console.error('Failed to update book:', error)
      alert('Failed to update book. Please try again.')
    }
  }

  const currentYear = new Date().getFullYear()

  if (loading) return <div className="loading">Loading book details...</div>

  return (
    <div className="form-container">
      <h2>Edit Book</h2>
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
            min="0"
          />
        </div>

        <div className="form-group">
          <label htmlFor="shelfLocation">Shelf Location</label>
          <input
            type="text"
            id="shelfLocation"
            name="shelfLocation"
            value={book.shelfLocation || ''}
            onChange={handleChange}
            placeholder="e.g., A-3"
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-submit">
            Update Book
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

export default EditBook