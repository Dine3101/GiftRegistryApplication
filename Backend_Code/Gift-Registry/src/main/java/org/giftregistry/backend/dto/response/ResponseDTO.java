package org.giftregistry.backend.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.giftregistry.backend.core.productservice.Product;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ResponseDTO<T extends Product> {
    private String status;
    private String message;
    private List<T> products;
}
