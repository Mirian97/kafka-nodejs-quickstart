const { Kafka } = require("kafkajs");

const kafka = new Kafka({
  clientId: "my-kafka-app",
  brokers: ["localhost:9092"],
});

const producer = kafka.producer();

const run = async () => {
  await producer.connect();
  await producer.send({
    topic: "greeting",
    messages: [{ value: "Hello KafkaJS user!!" }],
  });
};

run().catch(console.error);
