package org.giftregistry.backend.core.notificationservice;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
class Notification {

    private String productId;
    private String receiverId;
    private String message;

}
