import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { runStructuredAI, type ChatMessage } from '@/shared/lib/ai-providers';

const EvaluateRequestSchema = z
  .object({
    theme: z.string().trim().min(1).max(120),
    jlptLevel: z.enum(['ALL', 'N5', 'N4', 'N3', 'N2', 'N1']).default('N5'),
    promptEnglish: z.string().trim().min(1).max(500),
    promptJapanese: z.string().max(500).optional().default(''),
    imageDataUrl: z
      .string()
      .refine((val) => val.startsWith('data:image/'), 'Must be a valid image data URL')
      .optional(),
    textAnswer: z.string().trim().max(500).optional(),
  })
  .refine((data) => Boolean(data.imageDataUrl || data.textAnswer), {
    message: 'Either a handwritten canvas image or text answer is required',
  });

const EvaluateResponseSchema = z.object({
  recognizedText: z.string(),
  status: z.enum(['correct', 'almost', 'wrong']),
  isCorrect: z.boolean(),
  correctedJapanese: z.string(),
  furigana: z.string().optional().default(''),
  romaji: z.string().optional().default(''),
  englishMeaning: z.string().optional().default(''),
  explanation: z.string(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = EvaluateRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid request', details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { theme, jlptLevel, promptEnglish, promptJapanese, imageDataUrl, textAnswer } =
      parsed.data;
    const effectiveLevel = jlptLevel === 'ALL' ? 'N5-N4' : jlptLevel;
    const isVision = Boolean(imageDataUrl);

    const systemPrompt = [
      'You are a strict, accurate Japanese language tutor grading a learner answer.',
      isVision
        ? [
            'The learner handwrote their answer on an iPad drawing canvas image.',
            'STRICT GRADING RULES:',
            '1. First, transcribe ONLY the characters literally visible in the image into "recognizedText". If the image contains random scribbles, doodles, shapes, or unreadable marks, set "recognizedText" to "[unreadable]" or describe what is drawn.',
            '2. NEVER guess or hallucinate the expected answer if the strokes in the image do not clearly form those Japanese characters.',
            '3. Compare "recognizedText" against the prompt. If "recognizedText" is unrelated to the prompt, unreadable, blank, or wrong in meaning/grammar, you MUST set "status" to "wrong" and "isCorrect" to false.',
            '4. Set "status" to "correct" and "isCorrect" to true ONLY when the visibly written Japanese genuinely and accurately answers the prompt.',
          ].join('\n')
        : 'Evaluate whether the learner typed Japanese answer accurately responds to the prompt. If it is unrelated or incorrect, set "status" to "wrong" and "isCorrect" to false.',
      'Accept natural valid Japanese variations (e.g. polite です/ます or casual when appropriate, kanji or hiragana equivalents) ONLY when the written answer actually matches the prompt.',
      'Respond ONLY with a valid JSON object matching this exact shape:',
      '{',
      '  "recognizedText": "Exact text/characters literally visible in the image (or [unreadable] if not legible Japanese), or the typed text",',
      '  "status": "correct" | "almost" | "wrong",',
      '  "isCorrect": true or false (true ONLY when status is "correct"),',
      '  "correctedJapanese": "Best natural Japanese answer for the prompt",',
      '  "furigana": "Full hiragana reading of correctedJapanese",',
      '  "romaji": "Romaji of correctedJapanese",',
      '  "englishMeaning": "English meaning of correctedJapanese",',
      '  "explanation": "Brief, honest feedback in English explaining what was read and why it is right, almost right, or wrong"',
      '}',
    ].join('\n');

    const contextText = [
      `Theme: "${theme}"`,
      `JLPT Level: ${effectiveLevel}`,
      `Prompt (English): ${promptEnglish}`,
      promptJapanese ? `Prompt (Japanese): ${promptJapanese}` : null,
      textAnswer ? `Learner Answer: ${textAnswer}` : 'Learner Answer: (see attached handwritten image)',
    ]
      .filter(Boolean)
      .join('\n');

    const messages: ChatMessage[] = [
      { role: 'system', content: systemPrompt },
      imageDataUrl
        ? {
            role: 'user',
            content: [
              { type: 'text', text: contextText },
              { type: 'image_url', image_url: { url: imageDataUrl } },
            ],
          }
        : { role: 'user', content: contextText },
    ];

    const { data, provider } = await runStructuredAI(
      isVision ? 'vision' : 'text',
      messages,
      EvaluateResponseSchema,
      0.1
    );

    const normalizedRecognized = data.recognizedText.trim().toLowerCase();
    const isUnreadable =
      !normalizedRecognized ||
      normalizedRecognized.includes('unreadable') ||
      normalizedRecognized.includes('scribble');

    const finalStatus = isUnreadable ? 'wrong' : data.status;
    const finalIsCorrect = finalStatus === 'correct';

    return NextResponse.json({
      ...data,
      status: finalStatus,
      isCorrect: finalIsCorrect,
      provider,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to evaluate answer';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
