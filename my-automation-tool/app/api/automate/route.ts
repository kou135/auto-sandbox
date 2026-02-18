import { NextResponse } from 'next/server';
import { runAutomation, AutomationParams } from '../../../lib/automation';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { username, password, firstName, lastName, postalCode, itemName } = body;

    // Validate required fields
    if (!firstName || !lastName || !postalCode) {
      return NextResponse.json(
        { success: false, message: 'Missing required fields: firstName, lastName, postalCode' },
        { status: 400 }
      );
    }

    const params: AutomationParams = {
      username,
      password,
      firstName,
      lastName,
      postalCode,
      itemName,
    };

    // Run automation
    // Note: Since this is running on the server, we need to ensure playwight is installed and usable
    // If running in a lambda (Vercel), headless: false won't work. But this is for local dev as per requirements.
    const result = await runAutomation(params);

    if (result.success) {
      return NextResponse.json(result);
    } else {
      return NextResponse.json(result, { status: 500 });
    }
  } catch (error: any) {
    console.error('API Error:', error);
    return NextResponse.json(
      { success: false, message: error.message || 'Internal Server Error' },
      { status: 500 }
    );
  }
}
