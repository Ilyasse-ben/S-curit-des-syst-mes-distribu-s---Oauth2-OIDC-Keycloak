package net.ilyasse.invontoryservice;

import net.ilyasse.invontoryservice.entites.Product;
import net.ilyasse.invontoryservice.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;

@SpringBootApplication

public class InvontoryServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(InvontoryServiceApplication.class, args);
    }
    @Bean
    CommandLineRunner commandLineRunner(ProductRepository productRepository){
        return args -> {
            productRepository.save(Product.builder().name("PC").price(4000).quantity(5).build());
            productRepository.save(Product.builder().name("Smart Phone").price(2000).quantity(10).build());

            productRepository.save(Product.builder().name("printer").price(10000).quantity(5).build());

            productRepository.save(Product.builder().name("Computer").price(8000).quantity(5).build());

        };
    }

}
