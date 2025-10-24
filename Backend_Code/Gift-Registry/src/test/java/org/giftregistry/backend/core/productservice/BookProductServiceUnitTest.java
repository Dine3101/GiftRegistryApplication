package org.giftregistry.backend.core.productservice;

import org.giftregistry.backend.core.productservice.ProductManagerFactory;
import org.giftregistry.backend.dto.request.ProductRequestDTO;
import org.giftregistry.backend.dto.response.ResponseDTO;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.security.core.parameters.P;
import org.springframework.test.context.TestPropertySource;

import java.util.List;


import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
public class BookProductServiceUnitTest{

    @Mock
    private MongoTemplate mongoTemplate;
    @InjectMocks
    private BookProductRepository bookProductRepository;
    private BookProductCheckStrategy bookProductCheckStrategy;
    private BookProductConvertorStrategy bookProductConvertorStrategy;

    private BookProductManager bookProductManager;
    private ProductManagerFactory productManagerFactory;


    @BeforeEach
    public void init(){
        bookProductRepository=new BookProductRepository(mongoTemplate);
        bookProductCheckStrategy=new BookProductCheckStrategy();
        bookProductConvertorStrategy=new BookProductConvertorStrategy();
        bookProductManager=new BookProductManager(bookProductCheckStrategy,bookProductConvertorStrategy,bookProductRepository);
        List<ProductManager<? extends Product>> productManagerList=List.of(bookProductManager);
        productManagerFactory=new ProductManagerFactory(productManagerList);
    }

    private ProductRequestDTO getSampleProductRequestDTO(){
        ProductRequestDTO productRequestDTO=new ProductRequestDTO();
        productRequestDTO.setName("A Guide to Programmers");
        productRequestDTO.setAuthor("Will Flynn");
        productRequestDTO.setType("Textbook");
        productRequestDTO.setGenre("Academic");
        productRequestDTO.setCategory("BOOK");
        productRequestDTO.setSellerId("tester@testcommunity.com");
        productRequestDTO.setCost(1000);
        productRequestDTO.setDiscount(10);
        productRequestDTO.setStock(10);
        return productRequestDTO;
    }

    @Test
    public void TestProductCheckStrategy(){
        ProductRequestDTO productRequestDTO=new ProductRequestDTO();
        assertEquals(false,bookProductCheckStrategy.validateProduct(productRequestDTO));
        productRequestDTO.setName("A Guide to Programmers");
        assertEquals(false,bookProductCheckStrategy.validateProduct(productRequestDTO));
        productRequestDTO.setSellerId("tester@testcommunity.com");
        assertEquals(false,bookProductCheckStrategy.validateProduct(productRequestDTO));
        productRequestDTO.setAuthor("Will Flynn");
        assertEquals(false,bookProductCheckStrategy.validateProduct(productRequestDTO));
        productRequestDTO.setType("Textbook");
        assertEquals(false,bookProductCheckStrategy.validateProduct(productRequestDTO));
        productRequestDTO.setGenre("Academic");
        assertEquals(true,bookProductCheckStrategy.validateProduct(productRequestDTO));
        productRequestDTO.setCost(-100);
        assertEquals(false,bookProductCheckStrategy.validateProduct(productRequestDTO));
    }

    @Test
    public void TestProductConvertorStrategy(){
        ProductRequestDTO productRequestDTO=getSampleProductRequestDTO();
        BookProduct bookProduct=bookProductConvertorStrategy.getProduct(productRequestDTO);
        assertEquals(bookProduct.getName(),productRequestDTO.getName());
        assertEquals(bookProduct.getAuthor(),productRequestDTO.getAuthor());
        assertEquals(bookProduct.getType(),productRequestDTO.getType());
        assertEquals(bookProduct.getGenre(),productRequestDTO.getGenre());
        assertEquals(bookProduct.getCategory(),productRequestDTO.getCategory());
        assertEquals(bookProduct.getSellerId(),productRequestDTO.getSellerId());
        assertEquals(bookProduct.getCost(),productRequestDTO.getCost());
        assertEquals(bookProduct.getDiscount(),productRequestDTO.getDiscount());
        assertEquals(bookProduct.getStock(),productRequestDTO.getStock());
    }

    @Test
    public void TestProductManagerFactory(){
        ProductRequestDTO productRequestDTO=getSampleProductRequestDTO();
        Exception exception=assertThrows(IllegalArgumentException.class,()->productManagerFactory.buildProductManager("BUG"));
        ProductManager nProductManager=assertDoesNotThrow(()->productManagerFactory.buildProductManager("ELECTRONICS"));
        assertTrue(nProductManager==null);
        ProductManager productManager=assertDoesNotThrow(()->productManagerFactory.buildProductManager(productRequestDTO.getCategory()));
        assertTrue(productManager instanceof BookProductManager);
    }

    @Test
    public void TestProductManagerSellProduct() throws Exception {
        ProductRequestDTO productRequestDTO=getSampleProductRequestDTO();
        BookProduct product=bookProductConvertorStrategy.getProduct(productRequestDTO);
        when(mongoTemplate.save(product)).thenReturn(product);
        ResponseDTO responseDTO =assertDoesNotThrow(()->productManagerFactory.buildProductManager(productRequestDTO.getCategory()).sellProduct(productRequestDTO));
        assertEquals("201",responseDTO.getStatus());
        assertEquals(1,responseDTO.getProducts().size());
        System.out.println(responseDTO);
    }


}
