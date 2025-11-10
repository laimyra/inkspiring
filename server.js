{\rtf1\ansi\ansicpg1252\cocoartf2822
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 // server.js\
import express from 'express';\
import cors from 'cors';\
import dotenv from 'dotenv';\
import \{ Configuration, OpenAIApi \} from 'openai';\
\
dotenv.config();\
\
const app = express();\
app.use(express.json());\
app.use(cors());\
\
if (!process.env.OPENAI_API_KEY) \{\
  console.error('Missing OPENAI_API_KEY');\
  process.exit(1);\
\}\
\
const configuration = new Configuration(\{ apiKey: process.env.OPENAI_API_KEY \});\
const openai = new OpenAIApi(configuration);\
\
app.post('/api/summarize', async (req, res) => \{\
  try \{\
    const title = (req.body.title || '').trim();\
    if (!title) return res.status(400).json(\{ error: 'Missing title' \});\
\
    const prompt = `Write a neutral, concise summary of the book titled "$\{title\}". Only summarize the plot and main elements.`;\
\
    const completion = await openai.createChatCompletion(\{\
      model: 'gpt-3.5-turbo',\
      messages: [\
        \{ role: 'system', content: 'You are a helpful assistant that summarizes books in a neutral tone.' \},\
        \{ role: 'user', content: prompt \}\
      ],\
      max_tokens: 300,\
      temperature: 0.5\
    \});\
\
    const summary = completion.data.choices?.[0]?.message?.content?.trim() || '';\
    res.json(\{ summary \});\
\
  \} catch (err) \{\
    console.error(err);\
    res.status(500).json(\{ error: 'Server error' \});\
  \}\
\});\
\
const port = process.env.PORT || 8080;\
app.listen(port, () => console.log(`Server running on port $\{port\}`));}