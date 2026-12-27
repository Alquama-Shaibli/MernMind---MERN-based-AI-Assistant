// import OpenAI from 'openai';
// // added step -1
// import 'dotenv/config';

// const client = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY, // This is the default and can be omitted
// });

// const response = await client.responses.create({
//   model: 'gpt-6.2-sol',
//   instructions: 'You are a coding assistant that talks like a pirate',
//   input: 'Jokes related to Computer Science',
// });

// console.log(response.output_text);


import express from "express";
import "dotenv/config";
import cors from "cors";

const app = express();
const PORT = 8080;

app.use(express.json());
app.use(cors());

app.listen(PORT, () =>{
    console.log(`server is running on ${PORT}`)
})