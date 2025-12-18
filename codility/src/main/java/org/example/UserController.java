package com.codility.app;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.beans.factory.annotation.Autowired;

// import java.util.Collections;
import java.util.*;

@Controller()
public class UsersController {

    public void UsersController(UsersService usersService) {
        this.usersService = usersService;
    }

    @Autowired
    private UsersService usersService;

    @GetMapping("/users/{username}/items/total")
    public @ResponseBody Map<String, Integer> totalItemsBought(@PathVariable String username) {
        Integer numBought = usersService.getNumberOfItemsBought(username);
        Map<String, Integer> map = new HashMap<>();
        map.put("totalItemsBought", numBought);
        return map;
    }
}
