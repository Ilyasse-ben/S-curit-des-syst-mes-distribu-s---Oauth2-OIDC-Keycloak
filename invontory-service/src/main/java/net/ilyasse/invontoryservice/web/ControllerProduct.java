package net.ilyasse.invontoryservice.web;

import net.ilyasse.invontoryservice.entites.Product;
import net.ilyasse.invontoryservice.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/products")
public class ControllerProduct {
    @Autowired
    private ProductRepository productRepository;
    @GetMapping
    public List<Product> getAllProduct(){
        return productRepository.findAll();
    }
    @GetMapping("/{id}")
    public Product getProductById(@PathVariable Long id){
        return productRepository.findById(id).orElseThrow(()-> new RuntimeException("Product not find"));
    }
}
