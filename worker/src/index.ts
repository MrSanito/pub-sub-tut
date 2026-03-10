import { createClient } from "redis";

const client = createClient();

async function main() {
  await client.connect();
  console.log("Worker connected to Redis");

  while (true) {
    try {
        const response = await client.brPop("submissions", 0);

       console.log("Processing:", response?.element);

       await new Promise((resolve) => setTimeout(resolve, 1000));

      console.log("Processed user submission");
    } catch (error) {
      console.error("Error processing:", error);
    }
  }
}

main();
