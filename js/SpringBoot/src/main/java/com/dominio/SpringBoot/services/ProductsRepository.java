package com.dominio.SpringBoot.services;

import org.springframework.data.jpa.repository.JpaRepository;
import com.dominio.SpringBoot.models.Product; 


public interface ProductsRepository extends JpaRepository<Product, Integer> {

}
