package org.giftregistry.backend.configuration.datasource;

import com.mongodb.ConnectionString;
import com.mongodb.MongoClientSettings;
import com.mongodb.client.MongoClient;
import com.mongodb.client.MongoClients;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.boot.autoconfigure.mongo.MongoProperties;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Primary;
import org.springframework.data.mongodb.MongoDatabaseFactory;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.SimpleMongoClientDatabaseFactory;

import java.util.concurrent.TimeUnit;

@Configuration
public class EventManagementDataSourceConfiguration {

    @Autowired
    private MongoDBConfiguration mongoDBConfiguration;

    @Primary
    @Bean(name="EventManagementMongoDBClientProperties")
    @ConfigurationProperties(prefix = "spring.data.mongodb.eventmanagement")
    public MongoProperties buildMongoDBClientProperties(){
        return new MongoProperties();
    }

    @Primary
    @Bean(name="EventManagementMongoDBClient")
    public MongoClient buildMongoClient(@Qualifier("EventManagementMongoDBClientProperties") MongoProperties mongoDbClientProperties){
        MongoClientSettings mongoDBClientSettings=MongoClientSettings.builder()
                .applyConnectionString(new ConnectionString(mongoDbClientProperties.getUri()))
                .applyToConnectionPoolSettings(pool->{
                    pool.maxSize(mongoDBConfiguration.getMaxPool());
                    pool.minSize(mongoDBConfiguration.getMinPool());
                    pool.maxWaitTime(mongoDBConfiguration.getMaxWaitTime(),TimeUnit.MILLISECONDS);
                    pool.maxConnectionIdleTime(300000,TimeUnit.MILLISECONDS);
                })
                .build();

        return MongoClients.create(mongoDBClientSettings);
    }

    @Primary
    @Bean(name="EventManagementMongoDBFactory")
    public MongoDatabaseFactory buildMongoDBFactory(@Qualifier("EventManagementMongoDBClient") MongoClient mongoDBClient,@Qualifier("EventManagementMongoDBClientProperties") MongoProperties mongoDBProperties){
        return new SimpleMongoClientDatabaseFactory(mongoDBClient,mongoDBProperties.getDatabase());
    }

    @Primary
    @Bean(name="EventManagementDBMongoTemplate")
    public MongoTemplate mongoTemplate(@Qualifier("EventManagementMongoDBFactory") MongoDatabaseFactory mongoDBFactory){
        return new MongoTemplate(mongoDBFactory);
    }
}
