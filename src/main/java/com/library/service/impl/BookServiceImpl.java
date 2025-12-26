package com.library.service.impl;

import com.library.model.Book;
import com.library.repository.BookRepository;
import com.library.service.BookService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.lang.NonNull;
import org.springframework.lang.Nullable;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class BookServiceImpl implements BookService {
    
    @Autowired
    private BookRepository bookRepository;
    
    @Override
    @NonNull
    public Book addBook(@NonNull Book book) {
        return bookRepository.save(book);
    }
    
    @Override
    @NonNull
    public List<Book> getAllBooks() {
        List<Book> books = bookRepository.findAll();
        return books != null ? books : List.of();
    }
    
    @Override
    @NonNull
    public Optional<Book> getBookById(@NonNull String id) {
        return bookRepository.findById(id);
    }
    
    @Nullable
    @Override
    public Book updateBook(@NonNull String id, @NonNull Book bookDetails) {
        Optional<Book> optionalBook = bookRepository.findById(id);
        
        if (optionalBook.isPresent()) {
            Book book = optionalBook.get();
            
            if (bookDetails.getTitle() != null) {
                book.setTitle(bookDetails.getTitle());
            }
            
            if (bookDetails.getAuthor() != null) {
                book.setAuthor(bookDetails.getAuthor());
            }
            
            if (bookDetails.getGenre() != null) {
                book.setGenre(bookDetails.getGenre());
            }
            
            // Always update publication year (int cannot be null)
            book.setPublicationYear(bookDetails.getPublicationYear());
            
            if (bookDetails.getShelfLocation() != null) {
                book.setShelfLocation(bookDetails.getShelfLocation());
            }
            
            return bookRepository.save(book);
        }
        
        return null; // Book not found
    }
    
    @Override
    public void deleteBookById(@NonNull String id) {
        bookRepository.deleteById(id);
    }
    
    @Override
    @NonNull
    public List<Book> findBooksByPublicationYear(int year) {
        List<Book> books = bookRepository.findByPublicationYear(year);
        return books != null ? books : List.of();
    }
    
    @Nullable
    @Override
    public String getGenreByBookId(@NonNull String id) {
        return bookRepository.findById(id)
                .map(Book::getGenre)
                .orElse(null);
    }
    
    @Override
    public void deleteBooksByPublicationYear(int year) {
        List<Book> books = bookRepository.findByPublicationYear(year);
        if (books != null && !books.isEmpty()) {
            bookRepository.deleteAll(books);
        }
    }
}