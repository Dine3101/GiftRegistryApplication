package org.giftregistry.backend.configuration.datasource;

import lombok.Data;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Component;

@Component
@Data
public class MongoDBConfiguration {
    @Value("${spring.data.mongodb.eventmanagement.custom.pool.max}")
    private int maxPool;
    @Value("${spring.data.mongodb.eventmanagement.custom.pool.min}")
    private int minPool;
    @Value("${spring.data.mongodb.eventmanagement.custom.pool.max-wait-time}")
    private int maxWaitTime;
    @Value("${spring.data.mongodb.eventmanagement.custom.pool.max-connection-idle-time}")
    private int maxConnectionIdleTime;
}
