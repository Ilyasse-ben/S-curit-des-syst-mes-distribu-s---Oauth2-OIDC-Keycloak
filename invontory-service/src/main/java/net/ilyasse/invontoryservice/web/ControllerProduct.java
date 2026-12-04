package net.ilyasse.invontoryservice.web;

import net.ilyasse.invontoryservice.entites.Product;
import net.ilyasse.invontoryservice.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
public class ControllerProduct {
    @Autowired
    private ProductRepository productRepository;
    @GetMapping
    @PreAuthorize("hasAuthority('user')")
    public List<Product> getAllProduct(){
        return productRepository.findAll();
    }
    @GetMapping("/{id}")
    @PreAuthorize("hasAuthority('admin')")

    public Product getProductById(@PathVariable Long id){
        return productRepository.findById(id).orElseThrow(()-> new RuntimeException("Product not find"));
    }
    @GetMapping("/auth")
    public Authentication authentication(Authentication authentication){
        return authentication;
    }
}
