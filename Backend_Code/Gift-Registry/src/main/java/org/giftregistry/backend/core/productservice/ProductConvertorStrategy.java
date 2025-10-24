package org.giftregistry.backend.core.productservice;

import org.giftregistry.backend.dto.request.ProductRequestDTO;
import org.springframework.stereotype.Component;

abstract class ProductConvertorStrategy<T extends Product> {
    public abstract T getProduct(ProductRequestDTO productRequestDTO);
}

@Component
class BookProductConvertorStrategy extends ProductConvertorStrategy<BookProduct>{
    @Override
    public BookProduct getProduct(ProductRequestDTO productRequestDTO){
        BookProduct bookProduct=new BookProduct();
        bookProduct.setName(productRequestDTO.getName());
        bookProduct.setAuthor(productRequestDTO.getAuthor());
        bookProduct.setType(productRequestDTO.getType());
        bookProduct.setGenre(productRequestDTO.getGenre());
        bookProduct.setCategory(productRequestDTO.getCategory());
        bookProduct.setSellerId(productRequestDTO.getSellerId());
        bookProduct.setCost(productRequestDTO.getCost());
        bookProduct.setDiscount(productRequestDTO.getDiscount());
        bookProduct.setStock(productRequestDTO.getStock());
        return bookProduct;
    }
}
