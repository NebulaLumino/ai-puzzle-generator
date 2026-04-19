import { NextRequest, NextResponse } from 'next/server';

function getClient() {
  const OpenAI = require('openai');
  return new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    baseURL: 'https://api.deepseek.com/v1',
  });
}

export async function POST(req: NextRequest) {
  try {
    const { topic, puzzleType, difficulty } = await req.json();
    if (!topic) return NextResponse.json({ error: 'Topic is required' }, { status: 400 });

    const client = getClient();

    const puzzleFormats: Record<string, string> = {
      crossword: 'Generate 10-15 crossword clues (5 across, 5 down) on the topic. Include clue number, direction (A/D), clue text, and answer. Vary difficulty across the clues.',
      wordsearch: 'Generate a 15x15 word search grid with 12 hidden words related to the topic, plus a word list.',
      fillblank: 'Generate 10 fill-in-the-blank sentences/clues related to the topic, with the answer hidden after a line.',
      cryptic: 'Generate 8 cryptic crossword clues on the topic, with explanations of wordplay and definition.',
      trivia: 'Generate 12 trivia questions on the topic with answers, organized by difficulty.',
    };

    const systemPrompt = `You are a puzzle master and trivia expert. Generate creative, accurate, and engaging puzzles. For crossword clues, follow standard conventions (definition separated from wordplay where applicable). Make sure answers are correct and clues are solvable.`;

    const userPrompt = `Generate a ${difficulty} difficulty ${puzzleType} puzzle on the topic: "${topic}".\n\n${puzzleFormats[puzzleType] || puzzleFormats.crossword}\n\nFormat the output clearly and readably.`;

    const completion = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      temperature: 0.8,
    });

    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
