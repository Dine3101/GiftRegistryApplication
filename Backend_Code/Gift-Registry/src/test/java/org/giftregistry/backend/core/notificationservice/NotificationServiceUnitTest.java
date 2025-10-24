package org.giftregistry.backend.core.notificationservice;


import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.junit.jupiter.MockitoExtension;
import static org.junit.jupiter.api.Assertions.*;

public class NotificationServiceUnitTest {

    private NotificationManager notificationManager;

    @BeforeEach
    public void init(){
        notificationManager=new NotificationManager();
        notificationManager.init(30,5);
    }

    @Test
    public void testSendNotification(){
        boolean status=notificationManager.sendNotification("TestProductId","TestReceiverId","TestMessage");
        assertTrue(status);
    }
}
