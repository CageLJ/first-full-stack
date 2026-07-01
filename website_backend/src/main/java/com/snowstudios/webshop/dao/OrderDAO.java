package com.snowstudios.webshop.dao;

import com.snowstudios.webshop.dto.OrderDTO;
import com.snowstudios.webshop.dto.ProductDTO;
import com.snowstudios.webshop.models.CustomUser;
import com.snowstudios.webshop.models.Order;
import com.snowstudios.webshop.models.OrderProduct;
import com.snowstudios.webshop.models.Product;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ResponseStatusException;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Component
public class OrderDAO {

    private OrderRepository orderRepository;
    private UserRepository userRepository;
    private OrderProductRepository orderProductRepository;
    private ProductRepository productRepository;

    public OrderDAO(OrderRepository orderRepository, UserRepository userRepository, OrderProductRepository orderProductRepository, ProductRepository productRepository) {
        this.orderRepository = orderRepository;
        this.userRepository = userRepository;
        this.orderProductRepository = orderProductRepository;
        this.productRepository = productRepository;
    }

    public void createOrder(OrderDTO orderDTO) {
        String userEmail = (String) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        List<OrderProduct> orderProducts = new ArrayList<>();
        CustomUser customUser = (this.userRepository.findByEmail(userEmail));
        if (customUser != null) {
            System.out.println("user found");
        } else {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found");
        }

        for (ProductDTO productDTO: orderDTO.products){
            Optional<Product> optionalProduct = this.productRepository.findById(productDTO.id);
            if (optionalProduct.isPresent()) {
                Product product = optionalProduct.get();
                OrderProduct orderProduct = new OrderProduct(product);
                orderProducts.add(orderProduct);
            } else {
                throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Product not found");
            }
        }
        Order order = new Order(
                orderDTO.adress,
                customUser,
                orderDTO.nameUser,
                orderDTO.totalPrice,
                orderProducts
        );
        this.orderRepository.save(order);
        for (OrderProduct orderProduct: orderProducts) {
            orderProduct.setOrder(order);
            this.orderProductRepository.save(orderProduct);
        }
    }

    public List<Order> getAllOrders() {
        String userEmail = (String) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        CustomUser customUser = (this.userRepository.findByEmail(userEmail));
        if (customUser != null) {
            System.out.println("user found");
        } else {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found");
        }
        List<Order> orders = this.orderRepository.findByUser(customUser);
        return orders;
    }
}
