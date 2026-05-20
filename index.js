import {config} from 'dotenv'
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { response } from 'express';
import { PromptTemplate } from '@langchain/core/prompts';
config()

const model = new ChatGoogleGenerativeAI({
    model:"gemini-2.5-flash",
    apiKey:process.env.GENIMI_API_KEY
})

const PromptsTemplate = PromptTemplate.fromTemplate(`
    explian {topic} is very simple way like ELI5,
    make sure to include the core concepts and avoid uncessary jargon.
    make the answer as concise as possible.
    `)

    PromptsTemplate.pipe(model).invoke({topic:"express"}).then(response => {
        console.log(response.content);
    })
