package com.snowstudios.webshop.dao;

import com.snowstudios.webshop.dto.ProductDTO;
import com.snowstudios.webshop.models.Product;
import com.snowstudios.webshop.models.ProductCategory;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Optional;

@Component
public class ProductDAO {

    private ProductRepository productRepository;
    private ProductCategoryRepository productCategoryRepository;

    public ProductDAO(ProductRepository productRepository, ProductCategoryRepository productCategoryRepository) {
        this.productRepository = productRepository;
        this.productCategoryRepository = productCategoryRepository;
    }

    public List<Product> getAllProducts() {
        List<Product> products = productRepository.findAll();
        return products;
    }

    public Product getProductById(long id) {
        Optional<Product> product = productRepository.findById(id);
        if (product.isPresent()) {
            return product.get();
        }
        else {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "product not found"
            );
        }
    }

    public void createProduct(ProductDTO productDTO) {
        Optional<ProductCategory> categoryOptional = productCategoryRepository.findById(productDTO.catagoryId);
        if (categoryOptional.isPresent()) {
            ProductCategory category = categoryOptional.get();
            Product product = new Product(productDTO.name, productDTO.description, productDTO.price, category, productDTO.image);
            this.productRepository.save(product);
        } else {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "Category not found"
            );
        }
    }

    public void updateProductById(Long id, ProductDTO productDTO) {
        Optional<Product> productOptional = productRepository.findById(id);
        if (productOptional.isPresent()) {
            Product product = productOptional.get();
            product.setName(productDTO.name);
            product.setDescription(productDTO.description);
            product.setPrice(productDTO.price);
            this.productRepository.save(product);
        } else {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "Category not found"
            );
        }
    }

    public void deleteProductById(Long id) {
        Optional<Product> optionalProduct = this.productRepository.findById(id);
        if (optionalProduct.isPresent()) {
            Product product = optionalProduct.get();
            this.productRepository.delete(product);
        }
    }
}
