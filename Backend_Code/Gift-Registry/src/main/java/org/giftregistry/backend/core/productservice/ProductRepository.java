package org.giftregistry.backend.core.productservice;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.stereotype.Repository;

import java.util.List;

abstract class ProductRepository<T extends Product>{

    public abstract void saveProduct(T product) throws Exception;
    public abstract T getProduct(String id) throws Exception;

    public abstract List<T> getProducts() throws Exception;
}

@Repository
class BookProductRepository extends ProductRepository<BookProduct>{
    private MongoTemplate mongoTemplate;

    @Autowired
    public BookProductRepository(@Qualifier("EventManagementDBMongoTemplate") MongoTemplate mongoTemplate){
        this.mongoTemplate=mongoTemplate;
    }
    @Override
    public void saveProduct(BookProduct product) throws Exception{
        mongoTemplate.save(product);
    }
    @Override
    public BookProduct getProduct(String id) throws Exception{
        return mongoTemplate.findById(id,BookProduct.class);
    }

    @Override
    public List<BookProduct> getProducts() throws Exception{
        return mongoTemplate.findAll(BookProduct.class,"products");
    }
}


