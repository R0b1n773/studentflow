import { NextResponse, NextRequest } from 'next/server';
import { db } from '@/lib/db';
import { summarizeNotes, extractKeywords } from '@/lib/summarizer';
import { verifyToken, getTokenFromHeader } from '@/lib/auth';

export async function GET(request: NextRequest) {
  try {
    const token = getTokenFromHeader(request.headers.get('authorization') || '');
    
    if (!token) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 401 }
      );
    }

    const notes = await db.note.findMany({
      where: { userId: payload.userId },
      orderBy: { createdAt: 'desc' },
    });

    const formattedNotes = notes.map(note => ({
      ...note,
      keywords: JSON.parse(note.keywords),
    }));

    return NextResponse.json({ data: formattedNotes });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch notes' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const token = getTokenFromHeader(request.headers.get('authorization') || '');
    
    if (!token) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const summary = summarizeNotes(body.originalText, body.summaryLength || 'medium');
    const keywords = extractKeywords(body.originalText, 5);

    const newNote = await db.note.create({
      data: {
        className: body.className,
        originalText: body.originalText,
        summary,
        keywords: JSON.stringify(keywords),
        userId: payload.userId,
      },
    });

    return NextResponse.json(
      {
        ...newNote,
        keywords: JSON.parse(newNote.keywords),
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create note' },
      { status: 400 }
    );
  }
}
