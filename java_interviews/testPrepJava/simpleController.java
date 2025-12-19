package com.example.testPrepJava;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;

import com.example.testPrepJava.models.EntryModel;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;


@Data
@Controller()
public class simpleController {
    @Autowired
    private EntryRepository repository;

    private String hello = "Hello World";

    @GetMapping("")
    public @ResponseBody String getHello() {
        return hello;
    }
    
    @GetMapping("/{id}")
    public @ResponseBody char getByLetter(@PathVariable int id) {
        return hello.charAt(id);
    }
    
    @PostMapping("/entry")
    public String postMethodName(@RequestBody EntryModel entity) {
        //TODO: process POST request
        entity.setId("1");
        var res = repository.insert(entity);
        return res.toString();
    }
    
}
