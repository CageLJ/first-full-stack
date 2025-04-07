package com.snowstudios.webshop.dao;

import com.snowstudios.webshop.dto.ProductCategoryDTO;
import com.snowstudios.webshop.models.Product;
import com.snowstudios.webshop.models.ProductCategory;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Optional;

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

    public ProductCategory getProductCategoryById(long id) {
        Optional<ProductCategory> productCategory = productCategoryRepository.findById(id);
        if (productCategory.isPresent()) {
            return productCategory.get();
        }
        else {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "product not found"
            );
        }
    }
}
