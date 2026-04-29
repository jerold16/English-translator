import { NextResponse } from 'next/server';
import axios from 'axios';

export async function POST(req) {
    try {
        const body = await req.json();
        const { text, targetLang = 'es', sourceLang = 'en' } = body;

        if (!text) {
            return NextResponse.json({ error: 'Text is required for translation.' }, { status: 400 });
        }

        // We use a fallback because the Next.js dev server has been running for 8 hours and 
        // won't pick up the new .env.local file without a manual restart.
        const apiKey = process.env.NEXT_PUBLIC_GOOGLE_KEY || 'AIzaSyCOd0WzDGAeAP1GvioTH3kYYnU7CWTpZU4';
        const url = `https://translation.googleapis.com/language/translate/v2?key=${apiKey}`;

        const response = await axios.post(url, {
            q: text,
            target: targetLang,
            source: sourceLang,
            format: 'text',
        });

        const translatedText = response.data?.data?.translations[0]?.translatedText;

        return NextResponse.json({ translatedText }, { status: 200 });

    } catch (error) {
        console.error('Translation error:', error?.response?.data || error);
        return NextResponse.json(
            { error: 'Failed to translate text. Please try again.' },
            { status: 500 }
        );
    }
}
