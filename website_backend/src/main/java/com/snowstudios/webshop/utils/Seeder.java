package com.snowstudios.webshop.utils;

import com.snowstudios.webshop.dao.ProductCategoryRepository;
import com.snowstudios.webshop.dao.ProductRepository;
import com.snowstudios.webshop.models.Product;
import com.snowstudios.webshop.models.ProductCategory;
import org.springframework.context.event.ContextRefreshedEvent;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Component;

@Component
public class Seeder {

    private ProductRepository productRepository;
    private ProductCategoryRepository categoryRepository;

    public Seeder(ProductRepository productRepository, ProductCategoryRepository categoryRepository) {
        this.productRepository = productRepository;
        this.categoryRepository = categoryRepository;
    }

    @EventListener
    public void seed(ContextRefreshedEvent event) {
        ProductCategory clothing = new ProductCategory("Kleding");
        ProductCategory gear = new ProductCategory("Gear");
        ProductCategory extras = new ProductCategory("Accessoires");
        this.categoryRepository.save(clothing);
        this.categoryRepository.save(gear);
        this.categoryRepository.save(extras);

        Product task1 = new Product("snowpants", "waterproof pants with padding for snowboarding", 89.99,clothing, "snowboard_pants.avif");
        Product task2 = new Product("snowboarding jacket", "waterproof jacket for snowboarding", 129.99,clothing, "snowboard_jacket.avif");
        Product task3 = new Product("helmet", "helmet to keep you safe while you shred", 109.99,gear, "snowboard_helm.jpg");
        Product task4 = new Product("goggles", "goggles to ease sun on the eyes and keep the wind out of your eyes.", 99.99,gear, "goggles.avif");
        Product task5 = new Product("turtle knee pads", "soft knee pads that look like turtles", 29.99,extras, "turtle_knee-pads.jpg");
        Product task6 = new Product("dino suit", "dino suit cus fun", 39.99,extras, "turtle_knee-pads.jpg");

        this.productRepository.save(task1);
        this.productRepository.save(task2);
        this.productRepository.save(task3);
        this.productRepository.save(task4);
        this.productRepository.save(task5);
        this.productRepository.save(task6);
    }
}
