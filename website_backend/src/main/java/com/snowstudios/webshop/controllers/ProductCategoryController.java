package com.snowstudios.webshop.controllers;

import com.snowstudios.webshop.dao.ProductCategoryDAO;
import com.snowstudios.webshop.dto.ProductCategoryDTO;
import com.snowstudios.webshop.models.ProductCategory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("http://localhost:4200")
@RequestMapping("/categories")
public class ProductCategoryController {
    private ProductCategoryDAO productCategoryDAO;

    public ProductCategoryController(ProductCategoryDAO productCategoryDAO) {
        this.productCategoryDAO = productCategoryDAO;
    }

    @GetMapping
    public ResponseEntity<List<ProductCategory>> getAllCategories() {
        return ResponseEntity.ok(this.productCategoryDAO.getProductCategories());
    }
    @PostMapping("/create")
    public ResponseEntity<String> createCategory(@RequestBody ProductCategoryDTO productCategoryDTO) {
        this.productCategoryDAO.createProductCategory(productCategoryDTO);
        return ResponseEntity.ok("New Product category was created");
    }
}
