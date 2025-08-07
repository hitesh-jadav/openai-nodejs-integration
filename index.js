const express = require("express");
const { OpenAI } = require("openai");
require('dotenv').config();

const app = express();
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.post("/chat", async (req, res) => {
  const { prompt } = req.body;

  try {
        const response = await openai.chat.completions.create({
          messages: [{ role: 'user', content: prompt }],    // [{ role: 'system', content: 'You are a helpful assistant.' },{ role: 'user', content: 'Hello, who won the cricket match?' }, { role: 'assistant', content: 'India won the match.' },{ role: 'user', content: 'What was the score?' }]
          model: 'gpt-3.5-turbo',
        });
        res.json({ reply: response.choices[0].message.content });
      } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Something went wrong!' });
      }
}
);

app.listen(process.env.PORT || 5002, () => {
  console.log(`Server is running on http://localhost:${process.env.PORT || 5002}`);
});