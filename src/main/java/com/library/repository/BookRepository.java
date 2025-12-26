package com.library.repository;

import com.library.model.Book;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import org.springframework.lang.NonNull;
import java.util.List;
import java.util.Optional;

@Repository
public interface BookRepository extends MongoRepository<Book, String> {
    @NonNull
    List<Book> findByPublicationYear(int publicationYear);
    
    @Override
    @NonNull
    <S extends Book> S save(@NonNull S entity);
    
    @Override
    @NonNull
    Optional<Book> findById(@NonNull String id);
    
    @Override
    @NonNull
    List<Book> findAll();
}