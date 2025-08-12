import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const image = formData.get('image') as File;
    const question = formData.get('question') as string;
    const model = formData.get('model') as string || 'openai/gpt-4o-mini';
    const temperature = parseFloat(formData.get('temperature') as string) || 0.1;
    const maxTokens = parseInt(formData.get('maxTokens') as string) || 1500;
    const detailLevel = formData.get('detailLevel') as string || 'high';

    if (!image || !question) {
      return NextResponse.json(
        { error: 'Image and question are required' },
        { status: 400 }
      );
    }

    // Convert image to base64
    const bytes = await image.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const base64Image = buffer.toString('base64');
    const mimeType = image.type;

    // Enhanced prompt for better accuracy
    const enhancedPrompt = `Analyze this image carefully and answer the following question accurately and in detail:

Question: ${question}

Instructions for answering:
1. Carefully observe all details in the image
2. Provide specific and factual answers based on what is actually visible
3. If something is unclear or not visible, state so honestly
4. Give objective descriptions without excessive assumptions
5. Answer in clear and easy-to-understand English

Answer:`;

    // Prepare the request for OpenRouter
    const openRouterResponse = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': process.env.YOUR_SITE_URL || 'http://localhost:3000',
        'X-Title': 'Multi-Modal AI App',
      },
      body: JSON.stringify({
        model: model, // Use selected model
        messages: [
          {
            role: 'system',
            content: 'You are an AI assistant expert in analyzing images. Provide accurate, detailed, and objective answers based on what is actually visible in the image. Answer in clear English.'
          },
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: enhancedPrompt
              },
              {
                type: 'image_url',
                image_url: {
                  url: `data:${mimeType};base64,${base64Image}`,
                  detail: detailLevel // Use selected detail level
                }
              }
            ]
          }
        ],
        max_tokens: maxTokens,
        temperature: temperature, // Use selected temperature
        top_p: 0.9,
        frequency_penalty: 0.0,
        presence_penalty: 0.0
      })
    });

    if (!openRouterResponse.ok) {
      const errorData = await openRouterResponse.text();
      console.error('OpenRouter API Error:', errorData);
      return NextResponse.json(
        { error: 'Failed to get response from AI model' },
        { status: 500 }
      );
    }

    const data = await openRouterResponse.json();
    const answer = data.choices[0]?.message?.content || 'No answer received';

    return NextResponse.json({ answer });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
