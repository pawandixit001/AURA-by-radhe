import crypto from 'crypto';

interface ConsultationRequest {
  method?: string;
  body?: {
    name?: unknown;
    phone?: unknown;
    eventType?: unknown;
    eventDate?: unknown;
    city?: unknown;
    notes?: unknown;
  };
}

interface ConsultationResponse {
  status: (code: number) => ConsultationResponse;
  json: (body: unknown) => void;
  setHeader: (name: string, value: string) => void;
}

export default function handler(req: ConsultationRequest, res: ConsultationResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
  const phone = typeof req.body?.phone === 'string' ? req.body.phone.trim() : '';
  const eventType = typeof req.body?.eventType === 'string' ? req.body.eventType.trim() : '';
  const city = typeof req.body?.city === 'string' ? req.body.city.trim() : '';

  if (name.length < 2) {
    res.status(400).json({ error: 'Please enter your full name.' });
    return;
  }
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 8 || digits.length > 15) {
    res.status(400).json({ error: 'Please enter a valid phone or WhatsApp number.' });
    return;
  }
  if (!eventType) {
    res.status(400).json({ error: 'Please select an event type.' });
    return;
  }
  if (!city) {
    res.status(400).json({ error: 'Please enter your preferred city.' });
    return;
  }

  const referenceId = `AURA-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
  res.status(201).json({
    referenceId,
    createdAt: new Date().toISOString(),
    message: 'Your consultation request has been logged with our planning desk.',
  });
}
