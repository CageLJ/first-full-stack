package com.snowstudios.webshop.dao;

import com.snowstudios.webshop.models.OrderProduct;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderProductRepository extends JpaRepository<OrderProduct, Long> {
}
