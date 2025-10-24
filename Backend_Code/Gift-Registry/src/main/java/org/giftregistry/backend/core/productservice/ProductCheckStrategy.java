package org.giftregistry.backend.core.productservice;

import org.giftregistry.backend.dto.request.ProductRequestDTO;
import org.springframework.stereotype.Component;

abstract class ProductCheckStrategy {

    public boolean validateAttribute(String attribute){
        return attribute!=null && attribute!="";
    }

    public boolean validateAttribute(long attribute){
        return attribute>=0;
    }

    public boolean validateAttribute(int attribute){
        return attribute>=0;
    }
    public boolean validateMandatoryParameters(ProductRequestDTO productRequestDTO){
        return validateAttribute(productRequestDTO.getName())
                && validateAttribute(productRequestDTO.getSellerId())
                && validateAttribute(productRequestDTO.getCost())
                && validateAttribute(productRequestDTO.getDiscount());
    }
    public abstract boolean validateProduct(ProductRequestDTO productRequestDTO);
}

@Component
class BookProductCheckStrategy extends ProductCheckStrategy{
    @Override
    public boolean validateProduct(ProductRequestDTO productRequestDTO) {
        return validateMandatoryParameters(productRequestDTO)
                && validateAttribute(productRequestDTO.getAuthor())
                && validateAttribute(productRequestDTO.getType())
                && validateAttribute(productRequestDTO.getGenre());
    }
}
