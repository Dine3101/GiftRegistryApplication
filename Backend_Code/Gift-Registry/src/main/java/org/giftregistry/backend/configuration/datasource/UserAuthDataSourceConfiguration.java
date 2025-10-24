package org.giftregistry.backend.configuration.datasource;

import com.zaxxer.hikari.HikariDataSource;
import com.zaxxer.hikari.util.DriverDataSource;
import jakarta.persistence.EntityManagerFactory;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.boot.autoconfigure.jdbc.DataSourceProperties;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.boot.orm.jpa.EntityManagerFactoryBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Primary;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;
import org.springframework.jdbc.datasource.DriverManagerDataSource;
import org.springframework.orm.jpa.JpaTransactionManager;
import org.springframework.orm.jpa.LocalContainerEntityManagerFactoryBean;
import org.springframework.transaction.PlatformTransactionManager;
import org.springframework.transaction.annotation.EnableTransactionManagement;

import javax.sql.DataSource;

@Configuration
@EnableTransactionManagement
@EnableJpaRepositories(
        basePackages = "org.giftregistry.backend.repository.userauth",
        entityManagerFactoryRef="UserAuthEntityManagerFactory",
        transactionManagerRef = "UserAuthTransactionManager"
)
public class UserAuthDataSourceConfiguration {

    @Bean(name="UserAuthDataSourceProperties")
    @ConfigurationProperties(prefix="spring.datasource.userauth")
    public DataSourceProperties buildDataSourceProperties(){
        return new DataSourceProperties();
    }

    @Bean(name="UserAuthDataSource")
    public DataSource buildDataSource(@Qualifier("UserAuthDataSourceProperties")DataSourceProperties dataSourceProperties){

        HikariDataSource dataSource=dataSourceProperties
                .initializeDataSourceBuilder()
                .type(HikariDataSource.class)
                .build();

        dataSource.setMaximumPoolSize(10);
        dataSource.setPoolName("UserAuthDBConnectionPool");
        dataSource.setConnectionTimeout(30000);
        dataSource.setIdleTimeout(60000);
        dataSource.setMaxLifetime(1800000);

        return dataSource;

    }

    @Bean(name="UserAuthEntityManagerFactory")
    public LocalContainerEntityManagerFactoryBean buildEntityManagerFactory(EntityManagerFactoryBuilder builder,@Qualifier("UserAuthDataSource") DataSource dataSource){

        return builder
                .dataSource(dataSource)
                .packages("org.giftregistry.backend.entity.userauth")
                .persistenceUnit("UserAuthPersistenceUnit")
                .build();


    }

    @Bean(name="UserAuthTransactionManager")
    public PlatformTransactionManager buildTransactionManager(@Qualifier("UserAuthEntityManagerFactory") EntityManagerFactory entityManagerFactory){
        return new JpaTransactionManager(entityManagerFactory);
    }
}
