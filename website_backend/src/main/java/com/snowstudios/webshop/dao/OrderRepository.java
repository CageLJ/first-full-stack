package com.snowstudios.webshop.dao;

import com.snowstudios.webshop.models.CustomUser;
import com.snowstudios.webshop.models.Order;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByUser(CustomUser user);
}
