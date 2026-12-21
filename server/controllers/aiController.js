import { GoogleGenAI } from '@google/genai';

const MODE_INSTRUCTIONS = {
  explain:
    'ახსენი ეს თემა მარტივად, გასაგებად და სტრუქტურირებულად. გამოიყენე პრაქტიკული მაგალითები და მთავარი წესები.',
  quiz:
    'შეადგინე 5 სავარჯიშო კითხვა (ტესტური ან ღია) ამ თემაზე. ბოლოს ცალკე სექციად დაურთე სწორი პასუხები მოკლე განმარტებით.',
  lesson_plan:
    'შეადგინე მასწავლებლის/რეპეტიტორისთვის სტრუქტურირებული 45-წუთიანი გაკვეთილის გეგმა: მიზანი, შესავალი, ძირითადი ნაწილი, პრაქტიკული დავალება და შეფასება.',
  summary:
    'შეადგინე მოკლე, მკაფიო კონსპექტი: ძირითადი ტერმინები, ფორმულები ან წესები და 3 მთავარი დასამახსოვრებელი პუნქტი.',
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const generateWithFallback = async (ai, primaryModel, prompt) => {
  const models = [
    ...new Set([primaryModel, 'gemini-3.5-flash', 'gemini-3.1-flash-lite', 'gemini-3.6-flash']),
  ];
  let lastError;

  for (const model of models) {
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        return await ai.models.generateContent({ model, contents: prompt });
      } catch (error) {
        lastError = error;
        const status = error?.status;
        if (status === 503 || status === 429) {
          await sleep(1000 * (attempt + 1));
          continue;
        }
        if (status === 404) {
          break; // Try next fallback model
        }
        throw error;
      }
    }
  }

  throw lastError;
};

/**
 * @desc    Generate educational assistance using Google Gemini API
 * @route   POST /api/ai/assist
 * @access  Private
 */
export const generateStudyHelp = async (req, res, next) => {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.status(503);
      throw new Error('GEMINI_API_KEY არ არის კონფიგურირებული სერვერზე');
    }

    const { subject, grade, topic, mode = 'explain', extraNotes = '' } = req.body;
    const modePrompt = MODE_INSTRUCTIONS[mode] || MODE_INSTRUCTIONS.explain;

    const prompt = `შენ ხარ EduMate AI — გამოცდილი ქართველი მასწავლებელი და სასკოლო საგნების რეპეტიტორი.
უპასუხე გამართული ქართული ენით (არ შეურიო სხვა ანბანის ასოები), მკაფიოდ და აკადემიურად, მოსწავლის/მასწავლებლის დონის გათვალისწინებით. გამოიყენე სუფთა Markdown ფორმატირება.

საგანი: ${subject}
კლასი / დონე: ${grade}
თემა / კითხვა: ${topic}
${extraNotes ? `დამატებითი მითითება: ${extraNotes}` : ''}

დავალება: ${modePrompt}`;

    const ai = new GoogleGenAI({ apiKey });
    const primaryModel = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
    const response = await generateWithFallback(ai, primaryModel, prompt);

    const text = response.text;
    if (!text) {
      res.status(502);
      throw new Error('AI მოდელმა ცარიელი პასუხი დააბრუნა');
    }

    res.json({
      success: true,
      data: {
        reply: text,
        subject,
        grade,
        topic,
        mode,
      },
    });
  } catch (error) {
    if (error?.status === 503 || error?.status === 429) {
      res.status(503);
      return next(new Error('AI სერვისი დროებით გადატვირთულია. გთხოვთ სცადოთ რამდენიმე წამში.'));
    }
    next(error);
  }
};
