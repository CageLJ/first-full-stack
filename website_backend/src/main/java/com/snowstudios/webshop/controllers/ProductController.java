package com.snowstudios.webshop.controllers;

import com.snowstudios.webshop.dao.ProductDAO;
import com.snowstudios.webshop.dto.ProductDTO;
import com.snowstudios.webshop.models.Product;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
//@CrossOrigin("http://localhost:4200")
@CrossOrigin("http://s1156901.student.inf-hsleiden.nl:16901")
@RequestMapping("/products")
public class ProductController {

    private ProductDAO productDAO;

    public ProductController(ProductDAO productDAO) {
        this.productDAO = productDAO;
    }

    @GetMapping
    public ResponseEntity<List<Product>> getAllProducts() {
        List<Product> products = this.productDAO.getAllTasks();
        return ResponseEntity.ok(products);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Product> getProductById(@PathVariable long id) {
        Product product = this.productDAO.getProductById(id);
        return ResponseEntity.ok(product);
    }

//    @PostMapping("/create")
//    public ResponseEntity<String> createProduct(@RequestBody ProductDTO productDTO) {
//        this.productDAO.createProduct(productDTO);
//        return ResponseEntity.ok("Product created");
//    }
//
//    @PutMapping("/update/{id}")
//    public ResponseEntity<String> updateProduct(@PathVariable Long id, @RequestBody ProductDTO productDTO) {
//        this.productDAO.updateProductById(id, productDTO);
//        return ResponseEntity.ok("Product updated with id: " + id);
//    }
//
//    @DeleteMapping("/delete/{id}")
//    public ResponseEntity<String> deleteProduct(@PathVariable Long id) {
//        this.productDAO.deleteProductById(id);
//        return ResponseEntity.ok("Product deleted with id: " + id);
//    }

}
