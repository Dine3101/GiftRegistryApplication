package org.giftregistry.backend.core.notificationservice;


import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Component;
import org.springframework.stereotype.Service;

import java.util.concurrent.*;

@Service
public class NotificationManager implements ApplicationRunner {

    @Value("${notification-service.notification-queue-size}")
    private int notificationQueueSize;

    @Value("${notification-service.notification-queue.max-wait}")
    private long notificationQueueMaxWaitTime;

    @Value("${notification-service.consumer-thread-pool.size")
    private int consumerThreadPoolSize;
    private BlockingQueue<Notification> notificationQueue;
    private ExecutorService consumerThreadPool;

    public void init(){
        notificationQueue=new LinkedBlockingQueue<>(notificationQueueSize);
        consumerThreadPool= Executors.newFixedThreadPool(consumerThreadPoolSize);
        for(int i=1;i<=consumerThreadPoolSize;i++){
            consumerThreadPool.submit(new NotificationSender());
        }
    }

    /** Testing Purpose **/
    void init(int notificationQueueSize,int notificationQueueMaxWaitTime){
        this.notificationQueueSize=notificationQueueSize;
        this.notificationQueueMaxWaitTime=notificationQueueMaxWaitTime;
        init();
    }

    public boolean sendNotification(String productId,String receiverId,String message){
        Notification notification=new Notification(productId,receiverId,message);
        boolean status=false;
        try {
            status=notificationQueue.offer(notification,notificationQueueMaxWaitTime, TimeUnit.SECONDS);
        } catch (InterruptedException e) {
            System.out.println("Failure while adding Notification Object to NotificationQueue: "+notification);
        }
        return status;
    }

    @Override
    public void run(ApplicationArguments args) throws Exception {
        init();
    }
}
