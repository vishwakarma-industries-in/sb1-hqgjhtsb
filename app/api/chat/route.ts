import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const OPENROUTER_API_KEY = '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';

export async function POST(request: NextRequest) {
  try {
    const { message, model, history } = await request.json();

    if (!message || !model) {
      return NextResponse.json(
        { error: 'Message and model are required' },
        { status: 400 }
      );
    }

    // Prepare conversation history for the API
    const messages = [
      {
        role: 'system',
        content: 'You are Vishwakarma AI, an intelligent and helpful assistant. You are knowledgeable, creative, and always strive to provide accurate and helpful responses. Be conversational and engaging while maintaining professionalism.'
      },
      // Add conversation history
      ...history.map((msg: any) => ({
        role: msg.role,
        content: msg.content
      })),
      // Add current message
      {
        role: 'user',
        content: message
      }
    ];

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://vishwakarma-ai.vercel.app',
        'X-Title': 'Vishwakarma AI'
      },
      body: JSON.stringify({
        model: model,
        messages: messages,
        max_tokens: 1000,
        temperature: 0.7,
        stream: false
      })
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error('OpenRouter API Error:', errorData);
      return NextResponse.json(
        { error: 'Failed to get response from AI model' },
        { status: response.status }
      );
    }

    const data = await response.json();
    
    if (!data.choices || !data.choices[0] || !data.choices[0].message) {
      return NextResponse.json(
        { error: 'Invalid response from AI model' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      response: data.choices[0].message.content,
      model: model,
      usage: data.usage
    });

  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}