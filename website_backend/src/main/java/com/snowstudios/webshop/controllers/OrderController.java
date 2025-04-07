package com.snowstudios.webshop.controllers;

import com.snowstudios.webshop.dao.OrderDAO;
import com.snowstudios.webshop.dto.OrderDTO;
import com.snowstudios.webshop.models.Order;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
//@CrossOrigin("http://localhost:4200")
@CrossOrigin("http://s1156901.student.inf-hsleiden.nl:16901")
@RequestMapping("/orders")
public class OrderController {
    private OrderDAO orderDAO;

    public OrderController(OrderDAO orderDAO) {
        this.orderDAO = orderDAO;
    }
 // getmapping
    @GetMapping
    public ResponseEntity<List<Order>> getAllOrders() {
        List<Order> orders = this.orderDAO.getAllOrders();
        return ResponseEntity.ok(orders);
    }

    @PostMapping
    public ResponseEntity<String> addOrder(@RequestBody OrderDTO orderDTO) {
        this.orderDAO.createOrder(orderDTO);
        return ResponseEntity.ok("");
    }
}
