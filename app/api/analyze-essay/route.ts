import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { essay } = await request.json();

    if (!essay || typeof essay !== 'string') {
      return NextResponse.json(
        { error: 'Essay text is required' },
        { status: 400 }
      );
    }

    // Direct call to Ollama API
    const ollamaResponse = await fetch('http://localhost:11434/api/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama3.1', // or your preferred model
        prompt: `
        Analyze this essay and provide feedback in JSON format with these exact categories:
        
        - grammar: array of specific grammar suggestions with examples
        - structure: array of structure and organization suggestions  
        - tone: array of tone and style suggestions
        - overall: string with comprehensive overall feedback (2-3 sentences)
        - score: number between 0-100 representing overall essay quality
        
        Essay: ${essay.substring(0, 3000)} // Limit length to avoid token limits
        
        Return ONLY valid JSON with no additional text. Format:
        {
          "grammar": ["suggestion 1", "suggestion 2"],
          "structure": ["suggestion 1", "suggestion 2"],
          "tone": ["suggestion 1", "suggestion 2"],
          "overall": "Your overall feedback here",
          "score": 85
        }
        `,
        stream: false,
        options: {
          temperature: 0.3,
        }
      }),
    });

    if (!ollamaResponse.ok) {
      throw new Error(`Ollama error: ${ollamaResponse.statusText}`);
    }

    const ollamaData = await ollamaResponse.json();
    
    // Parse the JSON response from Ollama
    let feedback;
    try {
      // Extract JSON from the response
      const responseText = ollamaData.response;
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      
      if (jsonMatch) {
        feedback = JSON.parse(jsonMatch[0]);
      } else {
        feedback = JSON.parse(responseText);
      }
      
      // Validate the response structure
      if (!feedback.grammar || !feedback.structure || !feedback.tone || 
          !feedback.overall || typeof feedback.score !== 'number') {
        throw new Error('Invalid response format from Ollama');
      }
    } catch (parseError) {
      console.error('Failed to parse Ollama response:', ollamaData.response);
      
      // Fallback feedback if parsing fails
      feedback = {
        grammar: ["Could not parse detailed feedback. Please try again with a shorter essay."],
        structure: ["Analysis service is currently experiencing issues."],
        tone: ["Unable to provide tone analysis at this time."],
        overall: "We encountered an issue analyzing your essay. This might be due to the essay length or service availability. Please try again with a shorter essay.",
        score: 0
      };
    }

    return NextResponse.json({ feedback });
  } catch (error: any) {
    console.error('Error analyzing essay:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to analyze essay. Make sure Ollama is running on localhost:11434.' },
      { status: 500 }
    );
  }
}