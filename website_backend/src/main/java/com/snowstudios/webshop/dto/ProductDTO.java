package com.snowstudios.webshop.dto;

import com.fasterxml.jackson.annotation.JsonAlias;

public class ProductDTO {
    public String name;
    public String description;
    public double price;
    @JsonAlias("catagory_id")
    public long catagoryId;
    public String image;

    public ProductDTO(String name, String description, double price, long catagoryId, String image) {
        this.name = name;
        this.description = description;
        this.price = price;
        this.catagoryId = catagoryId;
        this.image = image;
    }
}
