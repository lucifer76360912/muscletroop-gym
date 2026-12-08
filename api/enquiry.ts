interface EnquiryPayload {
  fullName?: string;
  phone?: string;
  goal?: string;
  preferredTime?: string;
  message?: string;
  enquiryType?: 'membership' | 'visit';
}

interface ApiRequest {
  method?: string;
  body?: EnquiryPayload | string;
}

interface ApiResponse {
  status: (code: number) => ApiResponse;
  json: (data: Record<string, unknown>) => void;
}

function normalizeIndianPhone(raw: string): string {
  return raw.replace(/[\s\-()]/g, '');
}

function isValidIndianPhone(cleaned: string): boolean {
  return /^(\+91|91|0)?[6-9]\d{9}$/.test(cleaned);
}

export default function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  let body: EnquiryPayload = {};
  if (typeof req.body === 'string') {
    try {
      body = JSON.parse(req.body) as EnquiryPayload;
    } catch {
      return res.status(400).json({ ok: false, error: 'Invalid JSON payload' });
    }
  } else if (req.body && typeof req.body === 'object') {
    body = req.body;
  }

  const fullName = (body.fullName ?? '').trim();
  const phone = normalizeIndianPhone(body.phone ?? '');
  const goal = (body.goal ?? '').trim();
  const preferredTime = (body.preferredTime ?? '').trim();

  if (fullName.length < 2) {
    return res.status(400).json({ ok: false, error: 'Valid full name is required.' });
  }

  if (!isValidIndianPhone(phone)) {
    return res.status(400).json({
      ok: false,
      error: 'Valid 10-digit Indian mobile number is required.',
    });
  }

  if (!goal || !preferredTime) {
    return res.status(400).json({
      ok: false,
      error: 'Fitness goal and preferred contact time are required.',
    });
  }

  // Forward to external webhook if configured in Vercel Environment Variables
  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;
  if (webhookUrl) {
    fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        club: 'Octane Wellness Club — Sector 17, Chandigarh',
        fullName,
        phone,
        goal,
        preferredTime,
        message: (body.message ?? '').trim(),
        enquiryType: body.enquiryType ?? 'membership',
        submittedAt: new Date().toISOString(),
      }),
    }).catch(() => {
      // Non-blocking background forward; client still gets WhatsApp direct link
    });
  }

  return res.status(200).json({
    ok: true,
    channel: webhookUrl ? 'webhook-and-whatsapp' : 'validated-whatsapp',
    receivedAt: new Date().toISOString(),
  });
}
