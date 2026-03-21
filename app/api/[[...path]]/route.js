import { NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';
import { Resend } from 'resend';

const MONGO_URL = process.env.MONGO_URL;
const DB_NAME = process.env.DB_NAME || 'mindfarm';
const RESEND_API_KEY = process.env.RESEND_API_KEY;
const NOTIFY_EMAIL = 'rafi@mindfarminc.com';

function getResend() {
  if (!RESEND_API_KEY) return null;
  return new Resend(RESEND_API_KEY);
}

let cachedClient = null;
let dbAvailable = true;

async function getDb() {
  if (!MONGO_URL || MONGO_URL === 'mongodb://localhost:27017') {
    // Skip DB on environments without a real MongoDB connection
    const isVercel = process.env.VERCEL || process.env.VERCEL_ENV;
    if (isVercel) {
      dbAvailable = false;
      return null;
    }
  }
  try {
    if (!cachedClient) {
      const { MongoClient } = await import('mongodb');
      cachedClient = new MongoClient(MONGO_URL, {
        serverSelectionTimeoutMS: 5000,
        connectTimeoutMS: 5000,
      });
      await cachedClient.connect();
    }
    return cachedClient.db(DB_NAME);
  } catch (err) {
    console.warn('MongoDB not available:', err.message);
    dbAvailable = false;
    return null;
  }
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
      try {
        const db = await getDb();
        if (db) {
          const inquiries = await db
            .collection('inquiries')
            .find({})
            .sort({ created_at: -1 })
            .toArray();
          return NextResponse.json({ success: true, data: inquiries }, { headers });
        }
      } catch (dbError) {
        console.warn('MongoDB read skipped:', dbError.message);
      }
      return NextResponse.json({ success: true, data: [], message: 'Database not connected' }, { headers });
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

      // Run MongoDB save and email notification independently in parallel
      const dbPromise = (async () => {
        const db = await getDb();
        if (!db) throw new Error('MongoDB not available');
        await db.collection('inquiries').insertOne(inquiry);
        console.log(`Inquiry ${inquiry.id} saved to MongoDB`);
      })();

      const emailPromise = (async () => {
        const resend = getResend();
        if (!resend) throw new Error('RESEND_API_KEY not set');
        await resend.emails.send({
          from: 'MindFarm Inquiries <karan@contact.merekapade.com>',
          to: [NOTIFY_EMAIL],
          subject: `New Inquiry from ${name} — MindFarm`,
          html: `
            <div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; border: 1px solid #e5e0ed;">
              <div style="background: linear-gradient(135deg, #703da0, #562d80); padding: 32px; text-align: center;">
                <img src="https://www.mindfarminc.com/images/logo.png" alt="MindFarm Inc." width="60" height="60" style="display: block; margin: 0 auto 12px; border-radius: 12px;" />
                <h1 style="color: #ffffff; margin: 0; font-size: 24px; font-weight: 700;">MindFarm Inc.</h1>
                <p style="color: #d4b8f0; margin: 8px 0 0; font-size: 14px;">New Inquiry Received</p>
              </div>
              <div style="padding: 32px;">
                <p style="color: #333; font-size: 16px; margin: 0 0 24px;">A new inquiry has been submitted through the MindFarm website:</p>
                <table style="width: 100%; border-collapse: collapse;">
                  <tr>
                    <td style="padding: 12px 16px; background: #f8f5fc; border-radius: 8px 8px 0 0; font-weight: 600; color: #703da0; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px;">Name</td>
                    <td style="padding: 12px 16px; background: #f8f5fc; border-radius: 8px 8px 0 0; color: #333; font-size: 15px;">${name}</td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 16px; font-weight: 600; color: #703da0; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px;">Email</td>
                    <td style="padding: 12px 16px; color: #333; font-size: 15px;"><a href="mailto:${email}" style="color: #703da0; text-decoration: none;">${email}</a></td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 16px; background: #f8f5fc; font-weight: 600; color: #703da0; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px;">Company</td>
                    <td style="padding: 12px 16px; background: #f8f5fc; color: #333; font-size: 15px;">${company || 'Not provided'}</td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 16px; font-weight: 600; color: #703da0; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px; vertical-align: top;">Message</td>
                    <td style="padding: 12px 16px; color: #333; font-size: 15px; line-height: 1.6;">${message}</td>
                  </tr>
                </table>
                <div style="margin-top: 24px; padding: 16px; background: #f0ebf7; border-radius: 8px; border-left: 4px solid #703da0;">
                  <p style="margin: 0; color: #555; font-size: 13px;">Submitted on <strong>${new Date().toLocaleString('en-US', { dateStyle: 'full', timeStyle: 'short' })}</strong></p>
                  <p style="margin: 4px 0 0; color: #555; font-size: 13px;">Inquiry ID: <strong>${inquiry.id}</strong></p>
                </div>
              </div>
              <div style="padding: 20px 32px; background: #f8f5fc; text-align: center; border-top: 1px solid #e5e0ed;">
                <p style="margin: 0; color: #888; font-size: 12px;">MindFarm Inc. — Mindfulness Within. Limitless Beyond.</p>
              </div>
            </div>
          `,
        });
        console.log(`Email notification sent for inquiry ${inquiry.id}`);
      })();

      const [dbResult, emailResult] = await Promise.allSettled([dbPromise, emailPromise]);

      const dbOk = dbResult.status === 'fulfilled';
      const emailOk = emailResult.status === 'fulfilled';

      if (!dbOk) console.error(`MongoDB save failed for inquiry ${inquiry.id}:`, dbResult.reason?.message || dbResult.reason);
      if (!emailOk) console.error(`Email send failed for inquiry ${inquiry.id}:`, emailResult.reason?.message || emailResult.reason);

      const bothFailed = !dbOk && !emailOk;

      return NextResponse.json(
        {
          success: !bothFailed,
          bothFailed,
          dbSaved: dbOk,
          emailSent: emailOk,
          message: bothFailed
            ? 'We could not process your inquiry. Please reach out via WhatsApp.'
            : 'Inquiry submitted successfully. We will be in touch shortly.',
          data: { id: inquiry.id },
        },
        { status: bothFailed ? 503 : 201, headers }
      );
    }

    // Save quiz lead
    if (path === '/quiz-leads') {
      const body = await request.json();
      const { name, email, score, profile, answers } = body;

      if (!name || !email) {
        return NextResponse.json(
          { error: 'Name and email are required' },
          { status: 400, headers }
        );
      }

      const quizLead = {
        id: uuidv4(),
        name,
        email,
        score,
        profile,
        answers: answers || [],
        source: 'mental-fitness-quiz',
        created_at: new Date().toISOString(),
      };

      const dbPromise = (async () => {
        const db = await getDb();
        if (!db) throw new Error('MongoDB not available');
        await db.collection('quiz_leads').insertOne(quizLead);
        console.log(`Quiz lead ${quizLead.id} saved to MongoDB`);
      })();

      const emailPromise = (async () => {
        const resend = getResend();
        if (!resend) throw new Error('RESEND_API_KEY not set');
        const answersHtml = (answers || []).map((a, i) => `
          <tr>
            <td style="padding: 10px 16px; ${i % 2 === 0 ? 'background: #f8f5fc;' : ''} color: #555; font-size: 14px;"><strong>Q${i + 1}.</strong> ${a.question}</td>
            <td style="padding: 10px 16px; ${i % 2 === 0 ? 'background: #f8f5fc;' : ''} color: #333; font-size: 14px;">${a.selected} <span style="color:#999;">(${a.value}/3)</span></td>
          </tr>
        `).join('');

        await resend.emails.send({
          from: 'MindFarm Inquiries <karan@contact.merekapade.com>',
          to: [NOTIFY_EMAIL],
          subject: `New Quiz Lead: ${name} — ${profile} (${score}/15)`,
          html: `
            <div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; border: 1px solid #e5e0ed;">
              <div style="background: linear-gradient(135deg, #703da0, #562d80); padding: 32px; text-align: center;">
                <img src="https://www.mindfarminc.com/images/logo.png" alt="MindFarm Inc." width="60" height="60" style="display: block; margin: 0 auto 12px; border-radius: 12px;" />
                <h1 style="color: #ffffff; margin: 0; font-size: 24px; font-weight: 700;">MindFarm Inc.</h1>
                <p style="color: #d4b8f0; margin: 8px 0 0; font-size: 14px;">New Mental Fitness Quiz Lead</p>
              </div>
              <div style="padding: 32px;">
                <p style="color: #333; font-size: 16px; margin: 0 0 24px;">Someone just completed the Mental Fitness Score quiz:</p>
                <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
                  <tr>
                    <td style="padding: 12px 16px; background: #f8f5fc; border-radius: 8px 8px 0 0; font-weight: 600; color: #703da0; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px;">Name</td>
                    <td style="padding: 12px 16px; background: #f8f5fc; border-radius: 8px 8px 0 0; color: #333; font-size: 15px;">${name}</td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 16px; font-weight: 600; color: #703da0; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px;">Email</td>
                    <td style="padding: 12px 16px; color: #333; font-size: 15px;"><a href="mailto:${email}" style="color: #703da0; text-decoration: none;">${email}</a></td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 16px; background: #f8f5fc; font-weight: 600; color: #703da0; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px;">Score</td>
                    <td style="padding: 12px 16px; background: #f8f5fc; color: #333; font-size: 15px; font-weight: 700;">${score}/15</td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 16px; font-weight: 600; color: #703da0; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px;">Profile</td>
                    <td style="padding: 12px 16px; color: #333; font-size: 15px;">${profile}</td>
                  </tr>
                </table>
                <h3 style="color: #703da0; font-size: 14px; text-transform: uppercase; letter-spacing: 0.5px; margin: 24px 0 12px;">Answers</h3>
                <table style="width: 100%; border-collapse: collapse;">
                  ${answersHtml}
                </table>
                <div style="margin-top: 24px; padding: 16px; background: #f0ebf7; border-radius: 8px; border-left: 4px solid #703da0;">
                  <p style="margin: 0; color: #555; font-size: 13px;">Submitted on <strong>${new Date().toLocaleString('en-US', { dateStyle: 'full', timeStyle: 'short' })}</strong></p>
                  <p style="margin: 4px 0 0; color: #555; font-size: 13px;">Lead ID: <strong>${quizLead.id}</strong></p>
                </div>
              </div>
              <div style="padding: 20px 32px; background: #f8f5fc; text-align: center; border-top: 1px solid #e5e0ed;">
                <p style="margin: 0; color: #888; font-size: 12px;">MindFarm Inc. — Mindfulness Within. Limitless Beyond.</p>
              </div>
            </div>
          `,
        });
        console.log(`Quiz lead email sent for ${quizLead.id}`);
      })();

      const [dbResult, emailResult] = await Promise.allSettled([dbPromise, emailPromise]);

      const dbOk = dbResult.status === 'fulfilled';
      const emailOk = emailResult.status === 'fulfilled';

      if (!dbOk) console.error(`MongoDB save failed for quiz lead ${quizLead.id}:`, dbResult.reason?.message);
      if (!emailOk) console.error(`Email send failed for quiz lead ${quizLead.id}:`, emailResult.reason?.message);

      return NextResponse.json(
        { success: true, data: { id: quizLead.id } },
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
