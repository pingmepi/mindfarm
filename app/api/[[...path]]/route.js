import { NextResponse } from 'next/server';
import { MongoClient } from 'mongodb';
import { v4 as uuidv4 } from 'uuid';

const MONGO_URL = process.env.MONGO_URL;
const DB_NAME = process.env.DB_NAME || 'mindfarm';

let cachedClient = null;

async function getDb() {
  if (!cachedClient) {
    cachedClient = new MongoClient(MONGO_URL);
    await cachedClient.connect();
  }
  return cachedClient.db(DB_NAME);
}

function corsHeaders() {
  return {
    'Access-Control-Allow-Origin': process.env.CORS_ORIGINS || '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  };
}

export async function OPTIONS() {
  return NextResponse.json({}, { headers: corsHeaders() });
}

export async function GET(request) {
  const { pathname } = new URL(request.url);
  const path = pathname.replace('/api', '');
  const headers = corsHeaders();

  try {
    // Health check
    if (path === '/health' || path === '/' || path === '') {
      return NextResponse.json(
        {
          status: 'healthy',
          service: 'MindFarm API',
          version: '1.0.0',
          timestamp: new Date().toISOString(),
        },
        { headers }
      );
    }

    // Get all inquiries
    if (path === '/inquiries') {
      const db = await getDb();
      const inquiries = await db
        .collection('inquiries')
        .find({})
        .sort({ created_at: -1 })
        .toArray();
      return NextResponse.json({ success: true, data: inquiries }, { headers });
    }

    return NextResponse.json({ error: 'Not found' }, { status: 404, headers });
  } catch (error) {
    console.error('GET error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500, headers }
    );
  }
}

export async function POST(request) {
  const { pathname } = new URL(request.url);
  const path = pathname.replace('/api', '');
  const headers = corsHeaders();

  try {
    // Create inquiry
    if (path === '/inquiries') {
      const body = await request.json();
      const { name, email, company, message } = body;

      if (!name || !email || !message) {
        return NextResponse.json(
          { error: 'Name, email, and message are required' },
          { status: 400, headers }
        );
      }

      const db = await getDb();
      const inquiry = {
        id: uuidv4(),
        name,
        email,
        company: company || '',
        message,
        status: 'new',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      await db.collection('inquiries').insertOne(inquiry);

      return NextResponse.json(
        {
          success: true,
          message: 'Inquiry submitted successfully. We will be in touch shortly.',
          data: { id: inquiry.id },
        },
        { status: 201, headers }
      );
    }

    return NextResponse.json({ error: 'Not found' }, { status: 404, headers });
  } catch (error) {
    console.error('POST error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500, headers }
    );
  }
}

export async function PUT(request) {
  const headers = corsHeaders();
  return NextResponse.json({ error: 'Not found' }, { status: 404, headers });
}

export async function DELETE(request) {
  const headers = corsHeaders();
  return NextResponse.json({ error: 'Not found' }, { status: 404, headers });
}
