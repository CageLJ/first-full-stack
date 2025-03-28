package com.snowstudios.webshop.models;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;

import java.util.List;

@Entity
public class Product {
    @Id
    @GeneratedValue
    private Long id;
    private String name;
    private String description;
    private double price;
    private String image;

    @ManyToOne(cascade = CascadeType.MERGE)
    @JsonBackReference
    private ProductCategory catagory;

    @OneToMany(mappedBy = "product")
    @JsonBackReference
    private List<OrderProduct> orderProduct;


    public Product() {}

    public Product(String name, String description, double price, ProductCategory catagory, String image) {
        this.name = name;
        this.description = description;
        this.price = price;
        this.catagory = catagory;
        this.image = image;     
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public double getPrice() {
        return price;
    }

    public void setPrice(double price) {
        this.price = price;
    }

    public ProductCategory getCatagory() {
        return catagory;
    }

    public void setCatagory(ProductCategory catagory) {
        this.catagory = catagory;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getId() {
        return id;
    }

    public String getImage() {
        return image;
    }

    public void setImage(String image) {
        this.image = image;
    }
}
