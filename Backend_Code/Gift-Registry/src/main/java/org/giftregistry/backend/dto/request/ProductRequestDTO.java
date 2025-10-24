package org.giftregistry.backend.dto.request;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ProductRequestDTO {

    private String category;
    private String name;
    private String author;
    private String type;
    private String genre;
    private String brand;
    private String power;
    private String size;
    private String color;
    private long cost;
    private long discount;
    private String sellerId;
    private int stock;

}
