package com.snowstudios.webshop.dao;

import com.snowstudios.webshop.dto.ProductCategoryDTO;
import com.snowstudios.webshop.models.ProductCategory;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class ProductCategoryDAO {

    private ProductCategoryRepository productCategoryRepository;
    private ProductRepository productRepository;

    public ProductCategoryDAO(ProductCategoryRepository productCategoryRepository, ProductRepository productRepository) {
        this.productCategoryRepository = productCategoryRepository;
        this.productRepository = productRepository;
    }

    public List<ProductCategory> getProductCategories() {
        List<ProductCategory> categories = productCategoryRepository.findAll();
        return categories;
    }

    public void createProductCategory(ProductCategoryDTO productCategoryDTO) {
        ProductCategory productCategory = new ProductCategory(productCategoryDTO.name);
        productCategoryRepository.save(productCategory);
    }
}
