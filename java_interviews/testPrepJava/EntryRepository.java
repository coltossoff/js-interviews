package com.example.testPrepJava;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.example.testPrepJava.models.EntryModel;

@Repository
public interface EntryRepository extends MongoRepository<EntryModel, String> {
    
}
