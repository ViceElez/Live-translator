export async function POST(req: Request) {
    const { text, sourceLang, targetLang } = await req.json();

    if (!text || !targetLang) {
        return Response.json({ error: 'Missing fields' }, { status: 400 });
    }

    const source = sourceLang || 'auto';
    const encoded = encodeURIComponent(text);

    const res = await fetch(
        `https://lingva.ml/api/v1/${source}/${targetLang}/${encoded}`
    );

    if (!res.ok) {
        // fallback to second instance if lingva.ml is down
        const fallback = await fetch(
            `https://lingva.thedaviddelta.com/api/v1/${source}/${targetLang}/${encoded}`
        );
        const data = await fallback.json();
        return Response.json({ translated: data.translation });
    }

    const data = await res.json();
    return Response.json({ translated: data.translation });
}