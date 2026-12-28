import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

const noteFiles = new Set([
    '0.D 3',
    '1.A3',
    '2.Bb3',
    '3.C4',
    '4.D4',
    '5.E4',
    '6.F4',
    '7.G4',
    '8.A4',
    '9.C5',
    '10.D5',
    '11.E5',
    '12.F5',
    '13.A5',
]);

export async function GET(request: Request) {
    const note = new URL(request.url).searchParams.get('note');
    if (!note || !noteFiles.has(note)) {
        return Response.json({ error: 'Unknown note' }, { status: 404 });
    }

    const filePath = join(process.cwd(), 'public', 'sounds', `${note}.mp3`);
    const audio = await readFile(filePath);

    return Response.json(
        { audio: audio.toString('base64') },
        { headers: { 'Cache-Control': 'private, max-age=3600' } },
    );
}
