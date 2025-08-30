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
    const noteType = formData.get('noteType') as string;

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
    
    // Process each chunk and generate summary
    const summaries = [];
    for (const chunk of chunks) {
      let promptTemplate;
      
      if (noteType === 'flashcards') {
        promptTemplate = PromptTemplate.fromTemplate(`
          Create flashcards from the following text. For each important concept, 
          create a question and answer pair. Format each flashcard as:
          Q: [question]
          A: [answer]
          
          Text: {text}
        `);
      } else if (noteType === 'detailed') {
        promptTemplate = PromptTemplate.fromTemplate(`
          Create detailed study notes from the following text. Include key concepts, 
          definitions, examples, and important information. Organize with headings and bullet points.
          
          Text: {text}
        `);
      } else {
        promptTemplate = PromptTemplate.fromTemplate(`
          Create concise study notes from the following text. Focus on the most important 
          concepts and information. Use bullet points and keep it brief.
          
          Text: {text}
        `);
      }
      
      const chain = promptTemplate.pipe(ollama).pipe(new StringOutputParser());
      const summary = await chain.invoke({ text: chunk });
      summaries.push(summary);
    }
    
    // Combine all summaries
    const combinedSummary = summaries.join('\n\n');
    
    // Create a final refined summary
    const finalPrompt = PromptTemplate.fromTemplate(`
      Combine and refine the following study notes into a comprehensive, well-organized study guide.
      Ensure the notes are clear, organized, and cover all important concepts.
      Remove any redundancies and improve the flow.
      
      Notes: {notes}
      
      Refined Study Notes:
    `);
    
    const finalChain = finalPrompt.pipe(ollama).pipe(new StringOutputParser());
    const finalNotes = await finalChain.invoke({ notes: combinedSummary });
    
    return NextResponse.json({ notes: finalNotes });
  } catch (error) {
    console.error('Error generating notes:', error);
    return NextResponse.json(
      { error: 'Failed to generate notes. Please try again.' },
      { status: 500 }
    );
  }
}