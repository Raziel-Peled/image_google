import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI();

export default async (req) => {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method Not Allowed' }), { status: 405 });
  }

  try {
    const formData = await req.formData();
    const imageFile = formData.get('image');
    const customPrompt = formData.get('prompt')?.toString().trim();

    if (!imageFile) {
      return new Response(JSON.stringify({ error: 'לא נשלחה תמונה' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const arrayBuffer = await imageFile.arrayBuffer();
    const base64Image = Buffer.from(arrayBuffer).toString('base64');

    // אם המשתמש כתב שאלה חופשית - נשתמש בה; אחרת - תיאור כללי
    const finalPrompt = customPrompt
      ? `ענה על השאלה הבאה לגבי התמונה בעברית ברורה ומדויקת, בהתבסס אך ורק על מה שמופיע בתמונה: "${customPrompt}"`
      : 'תאר בפירוט מה אתה רואה בתמונה הזו. ענה בעברית ברורה וטבעית, בהתבסס רק על מה שמופיע בתמונה.';

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      config: {
        temperature: 0.2,
      },
      contents: [
        {
          inlineData: {
            data: base64Image,
            mimeType: imageFile.type || 'image/jpeg',
          },
        },
        finalPrompt,
      ],
    });

    if (response.text) {
      return new Response(JSON.stringify({ description: response.text }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    } else {
      return new Response(
        JSON.stringify({ error: 'המודל לא הצליח לייצר תשובה לתמונה הזו' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }
  } catch (error) {
    console.error('Error:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};