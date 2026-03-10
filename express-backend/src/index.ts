import express, { Request, Response } from "express";

import { createClient } from "redis";
const app = express();

const client = createClient();
client.connect();
app.use(express.json())

app.post("/submit",async (req: Request, res: Response) => {
    console.log("request came")
   const { problemId, userId, code, language } = await req.body;

  try {
      await client.lPush(
         "submissions",
         JSON.stringify({ problemId, userId, code, language }),
       );
     
       res.json({
         success: true,
         message: "Submission received",
       });
    
  } catch (error) {
    console.log(error)
    
  }

  // push to db to a
});

app.listen(3000, ()=> {
    console.log("your sever is listening on port 3000")
});
