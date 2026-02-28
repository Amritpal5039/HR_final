import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { ContactEnquiry } from '@/models/extras';
import { contactSchema } from '@/lib/validations';
import { badRequest, created, serverError } from '@/lib/api';
import { sendContactConfirmation } from '@/lib/mailer';

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body   = await req.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) return badRequest('Please fill all required fields', parsed.error.flatten().fieldErrors);
    const enquiry = await ContactEnquiry.create({ ...parsed.data, submittedAt: new Date() });
    sendContactConfirmation(parsed.data.email, parsed.data.firstName).catch(console.error);
    return created({ message: 'Message received! We will reply within 24 hours.', id: enquiry._id });
  } catch (err) { console.error(err); return serverError(); }
}
