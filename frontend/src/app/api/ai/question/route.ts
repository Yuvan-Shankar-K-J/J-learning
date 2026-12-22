import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { runStructuredAI } from '@/shared/lib/ai-providers';

const QuestionRequestSchema = z.object({
  theme: z.string().trim().min(1).max(120),
  jlptLevel: z.enum(['ALL', 'N5', 'N4', 'N3', 'N2', 'N1']).default('N5'),
  mode: z.enum(['qa', 'translate', 'mixed']).default('mixed'),
  previousQuestions: z.array(z.string()).max(10).optional().default([]),
});

const QuestionResponseSchema = z.object({
  taskType: z.enum(['question', 'translate']),
  promptEnglish: z.string().min(1),
  promptJapanese: z.string().optional().default(''),
  furigana: z.string().optional().default(''),
  romaji: z.string().optional().default(''),
  hint: z.string().optional().default(''),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = QuestionRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid request', details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { theme, jlptLevel, mode, previousQuestions } = parsed.data;
    const effectiveLevel = jlptLevel === 'ALL' ? 'N5-N4' : jlptLevel;

    const modeInstruction =
      mode === 'qa'
        ? 'Ask a conversational or situational question for the learner to answer in Japanese.'
        : mode === 'translate'
          ? 'Give an English sentence or phrase for the learner to translate and write in Japanese.'
          : 'Pick either a situational question to answer in Japanese OR an English sentence to translate into Japanese.';

    const avoidBlock =
      previousQuestions.length > 0
        ? `\nAvoid repeating these recent prompts:\n- ${previousQuestions.join('\n- ')}`
        : '';

    const { data, provider } = await runStructuredAI(
      'text',
      [
        {
          role: 'system',
          content: [
            'You are a friendly, precise Japanese language tutor.',
            'Respond ONLY with a valid JSON object matching this exact shape:',
            '{',
            '  "taskType": "question" | "translate",',
            '  "promptEnglish": "Clear instruction or question in English",',
            '  "promptJapanese": "Optional Japanese question if taskType is question, else empty string",',
            '  "furigana": "Reading of promptJapanese in hiragana, else empty string",',
            '  "romaji": "Romaji of promptJapanese, else empty string",',
            '  "hint": "Short helpful vocab/grammar hint in English without giving away the full answer"',
            '}',
          ].join('\n'),
        },
        {
          role: 'user',
          content: `Theme: "${theme}"\nTarget JLPT Level: ${effectiveLevel}\nInstruction: ${modeInstruction}\nKeep the expected Japanese answer concise enough (1 short sentence or phrase) to handwrite comfortably on an iPad.${avoidBlock}`,
        },
      ],
      QuestionResponseSchema,
      0.7
    );

    return NextResponse.json({ ...data, provider });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to generate question';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
