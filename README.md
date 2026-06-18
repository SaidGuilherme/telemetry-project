# Telemetry Project

Projeto com dois microserviços em NestJS para ingestão e processamento de telemetria.

## Service
- gateway-service — expõe API HTTP para receber telemetria e publica no Kafka (topic `telemetry.raw`).
  - Endpoint: POST /v1/telemetry — implementado em [gateway-service/src/api/controllers/v1/telemetry.controller.ts](gateway-service/src/api/controllers/v1/telemetry.controller.ts)  
  - Use case: [`PostTelemetryUseCase`](gateway-service/src/application/use-cases/post-telemetry.usecase.ts)  
  - Adapter Kafka: [gateway-service/src/infra/messaging/kafka-producer.adapter.ts](gateway-service/src/infra/messaging/kafka-producer.adapter.ts)  
  - Entidade Telemetry: [`Telemetry`](gateway-service/src/domain/entities/telemetry.entity.ts)  
  - Config: [gateway-service/package.json](gateway-service/package.json)

## Tecnologias
- Node.js + TypeScript
- NestJS

## Arquivos importantes
- Orquestração Docker: [docker-compose.yml](docker-compose.yml)  
- Exemplo de variáveis de ambiente: [.env.example](.env.example)  
- Entrypoints: [gateway-service/src/main.ts](gateway-service/src/main.ts), [processing-service/src/main.ts](processing-service/src/main.ts)  

## Dependências externas (onde baixar)
- Node.js (runtime de desenvolvimento): https://nodejs.org/

## Instalação e uso via Docker (recomendado)
1. Baixe o repositório utilizando o comando 'git clone https://github.com/SaidGuilherme/telemetry-project.git' na pasta do projeto.
2. Testes rápidos:
   - Publicar telemetria (Gateway):  
     curl -X POST http://localhost:3000/v1/telemetry -H "Content-Type: application/json" -d '{"lat":0,"lng":0,"speed":50,"fuel":90,"machine_id":"m1","timestamp":"2026-01-01T00:00:00Z"}'

Observações:
- Topic Kafka usado: `telemetry.raw` (publicado por [KafkaProducerAdapter](gateway-service/src/infra/messaging/kafka-producer.adapter.ts) e consumido por [TelemetryConsumer](processing-service/src/infra/messaging/telemetry.consumer.ts)).
