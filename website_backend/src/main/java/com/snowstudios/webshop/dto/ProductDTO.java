package com.snowstudios.webshop.dto;

import com.fasterxml.jackson.annotation.JsonAlias;

public class ProductDTO {
    public Long id;
    public String name;
    public String description;
    public double price;
    @JsonAlias("catagory_id")
    public Long catagoryId;
    public String image;

    public ProductDTO(String name, String description, double price, Long catagoryId, String image, Long id) {
        this.name = name;
        this.description = description;
        this.price = price;
        this.catagoryId = catagoryId;
        this.image = image;
        this.id = id;
    }
}
