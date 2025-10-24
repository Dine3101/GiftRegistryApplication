package org.giftregistry.backend.core.productservice;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.stereotype.Component;
import org.springframework.stereotype.Service;

import java.util.EnumMap;
import java.util.List;
import java.util.Map;

@Component
public class ProductManagerFactory {

    private final Map<ProductCategory,ProductManager<? extends Product>> productManagerRegistry;

    @Autowired
    public ProductManagerFactory(List<ProductManager<? extends Product>> productManagerList){
        productManagerRegistry=new EnumMap<>(ProductCategory.class);
        for(ProductManager<? extends Product> productManager:productManagerList){
            productManagerRegistry.put(productManager.getCategory(),productManager);
        }
    }

    public ProductManager<? extends Product> buildProductManager(String category) throws Exception{
        ProductCategory productCategory = ProductCategory.valueOf(category);
        return productManagerRegistry.get(productCategory);
    }
}
