package com.codility.app;

import com.codility.external.OrdersService;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service("orderservice")
public class UsersService {

    public void UserService(OrdersService ordersService) {
        this.ordersService = ordersService;
    }

    @Autowired
    private OrdersService ordersService;

    public int getNumberOfItemsBought(String username) {
        System.out.println(username);
        System.out.println(ordersService.itemsBought(username));
        return ordersService.itemsBought(username).size();
    }
}
