package org.giftregistry.backend.core.productservice;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.giftregistry.backend.dto.request.ProductRequestDTO;
import org.giftregistry.backend.dto.response.ResponseDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.springframework.stereotype.Service;

import java.util.List;


@AllArgsConstructor
public abstract class ProductManager<T extends Product>{

    private ProductCheckStrategy productCheckStrategy;
    private ProductConvertorStrategy<T> productConvertorStrategy;
    private ProductRepository<T> productRepository;

    /** Product Managers should have category **/
    public abstract ProductCategory getCategory();

    public ResponseDTO<T> getProducts(){
        try{
             return new ResponseDTO<T>("200","Success: Products are fetched successfully",productRepository.getProducts());
        }catch (Exception e){
            return new ResponseDTO<T>("500","Failure: Error while fetching products - "+e.getMessage(),null);
        }
    }

    public ResponseDTO<T> sellProduct(ProductRequestDTO productRequestDTO){

        if(productCheckStrategy.validateProduct(productRequestDTO)==false){
            return new ResponseDTO<T>("401","Failure: Product is missing mandatory fields",null);
        }
        T product=productConvertorStrategy.getProduct(productRequestDTO);
        try{
            productRepository.saveProduct(product);
            return new ResponseDTO<T>("201","Success: Product is added successfully", List.of(product));
        }catch(Exception e){
            return new ResponseDTO<T>("501","Failure: Product is not added due to error - "+e.getMessage(),null);
        }
    }
}

@Component
@Getter
class BookProductManager extends ProductManager<BookProduct>{

    private final ProductCategory category=ProductCategory.BOOK;
    @Autowired
    public BookProductManager(BookProductCheckStrategy productCheckStrategy,BookProductConvertorStrategy productConvertorStrategy,BookProductRepository productRepository){
        super(productCheckStrategy,productConvertorStrategy,productRepository);
    }

}
