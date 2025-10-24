package org.giftregistry.backend.core.productservice;

import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.mongodb.core.mapping.Document;


public interface Product {

    /** Template for mandatory fields with type **/
    String getCategory();
    String getName();
    String getSellerId();
    long getCost();
    long getDiscount();
    int getStock();
}


@Document(collection = "products")
@Data
@NoArgsConstructor
@AllArgsConstructor
class BookProduct implements Product {

    @Id
    private String id;
    private String name;
    private String author;
    private String type;
    private String genre;
    private String category;
    private String sellerId;
    private long cost;
    private long discount;
    private int stock;

}

