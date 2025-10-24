package org.giftregistry.backend.controller;

import org.giftregistry.backend.core.productservice.Product;
import org.giftregistry.backend.core.productservice.ProductManagerFactory;
import org.giftregistry.backend.dto.request.ProductRequestDTO;
import org.giftregistry.backend.dto.response.ResponseDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.LinkedList;
import java.util.List;

@RestController
@RequestMapping("/api/products/")
public class ProductController {

    private final ProductManagerFactory productManagerFactory;

    @Autowired
    public ProductController(ProductManagerFactory productManagerFactory){
        this.productManagerFactory=productManagerFactory;
    }

    @GetMapping("books")
    public ResponseDTO<? extends Product> getBookProducts(){
        try{
            ResponseDTO<? extends Product> responseDTO=productManagerFactory.buildProductManager("BOOK")
                    .getProducts();
            return responseDTO;
        }catch (Exception e){
            return new ResponseDTO("401","Failure: Invalid Product category",null);
        }
    }

    @PostMapping("sell")
    @PreAuthorize("hasRole('SELLER')")
    public ResponseDTO<? extends Product> sellProduct(@RequestBody ProductRequestDTO productRequestDTO){
        try{
            ResponseDTO<? extends Product> responseDTO=productManagerFactory.buildProductManager(productRequestDTO.getCategory())
                    .sellProduct(productRequestDTO);
            return responseDTO;
        }catch (Exception e){
            return new ResponseDTO("401","Failure: Invalid Product category",null);
        }
    }
}
