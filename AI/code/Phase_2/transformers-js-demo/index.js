import { pipeline } from "@huggingface/transformers";

async function main() {

  const classifier = await pipeline(
    "sentiment-analysis"
  );

  const sentences = [
    "This product is excellent",
    "I hate this service",
    "The experience was amazing",
    "The application is very slow"
  ];

  const results = await classifier(sentences);

  console.log(results);
}

main();