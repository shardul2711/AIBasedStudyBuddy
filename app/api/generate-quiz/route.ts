import { NextRequest, NextResponse } from 'next/server';
import { Ollama } from '@langchain/community/llms/ollama';
import { PDFLoader } from '@langchain/community/document_loaders/fs/pdf';
import { RecursiveCharacterTextSplitter } from 'langchain/text_splitter';
import { PromptTemplate } from '@langchain/core/prompts';
import { StringOutputParser } from '@langchain/core/output_parsers';

// Initialize Ollama connection
const ollama = new Ollama({
  baseUrl: process.env.OLLAMA_URL || 'http://localhost:11434',
  model: process.env.OLLAMA_MODEL || 'llama3.1',
});

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    const quizType = formData.get('quizType') as string;
    const questionCount = parseInt(formData.get('questionCount') as string) || 5;

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    // Extract text based on file type
    let text: string;
    if (file.type === 'application/pdf') {
      // For PDF files
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);
      
      // Create a blob for PDFLoader
      const blob = new Blob([buffer], { type: 'application/pdf' });
      const loader = new PDFLoader(blob);
      const docs = await loader.load();
      text = docs.map(doc => doc.pageContent).join('\n\n');
    } else if (file.type === 'text/plain') {
      // For text files
      text = await file.text();
    } else {
      return NextResponse.json({ error: 'Unsupported file type' }, { status: 400 });
    }

    // Split text into chunks
    const textSplitter = new RecursiveCharacterTextSplitter({
      chunkSize: 1000,
      chunkOverlap: 200,
    });
    
    const chunks = await textSplitter.splitText(text);
    
    // Process each chunk and generate questions
    const allQuestions: any[] = [];
    for (const chunk of chunks) {
      if (allQuestions.length >= questionCount) break;
      
      let promptTemplate;
      
      if (quizType === 'truefalse') {
        promptTemplate = PromptTemplate.fromTemplate(`
          Generate {count} true/false questions based on the following text. 
          For each question, provide:
          1. The question statement
          2. The correct answer (True or False)
          3. A brief explanation
          
          Format the response as a JSON array with objects containing:
          question: string,
          correctAnswer: string ("True" or "False"),
          explanation: string
          
          Text: {text}
          
          JSON:
        `);
      } else {
        promptTemplate = PromptTemplate.fromTemplate(`
          Generate {count} multiple-choice questions based on the following text. 
          For each question, provide:
          1. The question stem
          2. Four options (A, B, C, D)
          3. The correct answer (THE FULL TEXT OF THE CORRECT OPTION, not just the letter)
          4. A brief explanation
          
          Format the response as a JSON array with objects containing:
          question: string,
          options: string[] (exactly 4 options),
          correctAnswer: string (THE FULL TEXT OF THE CORRECT OPTION),
          explanation: string
          
          Text: {text}
          
          JSON:
        `);
      }
      
      const chain = promptTemplate.pipe(ollama).pipe(new StringOutputParser());
      const questionsJson = await chain.invoke({ 
        text: chunk, 
        count: Math.min(3, questionCount - allQuestions.length) 
      });
      
      try {
        // Try to parse the JSON response
        const questions = JSON.parse(questionsJson);
        if (Array.isArray(questions)) {
          allQuestions.push(...questions);
        }
      } catch (e) {
        console.error('Failed to parse questions JSON:', questionsJson);
        // If parsing fails, we'll just continue with the next chunk
      }
    }
    
    // If we didn't get enough questions, generate some more
    if (allQuestions.length < questionCount) {
      const remaining = questionCount - allQuestions.length;
      
      let promptTemplate;
      
      if (quizType === 'truefalse') {
        promptTemplate = PromptTemplate.fromTemplate(`
          Generate {count} additional true/false questions based on the overall content. 
          For each question, provide:
          1. The question statement
          2. The correct answer (True or False)
          3. A brief explanation
          
          Format the response as a JSON array with objects containing:
          question: string,
          correctAnswer: string ("True" or "False"),
          explanation: string
          
          JSON:
        `);
      } else {
        promptTemplate = PromptTemplate.fromTemplate(`
          Generate {count} additional multiple-choice questions based on the overall content. 
          For each question, provide:
          1. The question stem
          2. Four options (A, B, C, D)
          3. The correct answer (THE FULL TEXT OF THE CORRECT OPTION, not just the letter)
          4. A brief explanation
          
          Format the response as a JSON array with objects containing:
          question: string,
          options: string[] (exactly 4 options),
          correctAnswer: string (THE FULL TEXT OF THE CORRECT OPTION),
          explanation: string
          
          JSON:
        `);
      }
      
      const chain = promptTemplate.pipe(ollama).pipe(new StringOutputParser());
      const additionalQuestionsJson = await chain.invoke({ count: remaining });
      
      try {
        const additionalQuestions = JSON.parse(additionalQuestionsJson);
        if (Array.isArray(additionalQuestions)) {
          allQuestions.push(...additionalQuestions);
        }
      } catch (e) {
        console.error('Failed to parse additional questions JSON:', additionalQuestionsJson);
      }
    }
    
    // Limit to the requested number of questions
    const finalQuestions = allQuestions.slice(0, questionCount);
    
    // Generate a title for the quiz
    const titlePrompt = PromptTemplate.fromTemplate(`
      Generate a short, engaging title for a quiz based on the following content.
      The title should be 5-7 words long and appealing to students.
      
      Content: {text}
      
      Title:
    `);
    
    const titleChain = titlePrompt.pipe(ollama).pipe(new StringOutputParser());
    const title = await titleChain.invoke({ text: text.substring(0, 500) });
    
    return NextResponse.json({ 
      quiz: finalQuestions, 
      title: title.trim().replace(/["']/g, '') 
    });
  } catch (error) {
    console.error('Error generating quiz:', error);
    return NextResponse.json(
      { error: 'Failed to generate quiz. Please try again.' },
      { status: 500 }
    );
  }
}