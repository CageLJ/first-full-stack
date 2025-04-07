package com.snowstudios.webshop.dto;

import com.snowstudios.webshop.models.Product;

import java.util.List;

public class OrderDTO {
    public String adress;
    public String nameUser;
    public String totalPrice;
    public List<ProductDTO> products;
}
