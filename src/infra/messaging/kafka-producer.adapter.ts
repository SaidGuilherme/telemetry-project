import { Inject, Injectable, OnModuleInit } from "@nestjs/common";
import { ClientKafka } from '@nestjs/microservices';
import { MessagingEventBusPort } from "src/application/ports/messaging-event-bus.port";

@Injectable()
export class KafkaProducerAdapter implements MessagingEventBusPort, OnModuleInit {
    constructor(
        @Inject('KAFKA_SERVICE') private readonly kafkaService: ClientKafka
    ) {}

    async onModuleInit() {
        await this.kafkaService.connect();
        console.log('KafkaProducerAdapter connected to Kafka');
        //TODO: handle connection errors and retries
    }

    async publish(eventTopic: string, eventPayload: any): Promise<void> {
        this.kafkaService.emit(eventTopic, eventPayload);
    }
}