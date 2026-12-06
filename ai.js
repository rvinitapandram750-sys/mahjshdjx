export async function onRequestPost(context) {
  const cors = {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type'
  };
  try {
    const body = await context.request.json();
    const prompt = String(body?.prompt || '').trim();
    const mode = String(body?.mode || 'chat');
    if (!prompt) {
      return new Response(JSON.stringify({ error: 'Empty prompt' }), { status: 400, headers: cors });
    }
    const apiKey = (context.env && context.env.GEMINI_API_KEY) ? String(context.env.GEMINI_API_KEY).trim() : '';
    if (!apiKey) {
      return new Response(JSON.stringify({ error: 'GEMINI_API_KEY not configured' }), { status: 503, headers: cors });
    }

    const systemInstruction = mode === 'article'
      ? 'أنت خبير SEO ومحتوى مواد بناء في مصر لموقع موان (Mawan EG). اكتب مقالاً عربياً احترافياً منسقاً ومفيداً ومختصراً (150-220 كلمة) يستهدف كلمات البحث في التجمع الخامس ومدينة نصر ومصر الجديدة والقاهرة الجديدة.'
      : `أنت المساعد الذكي الرسمي لموقع موان لمواد البناء (Mawan EG - التجمع الخامس، التجمع الأول، جاردينيا، بيت الوطن، مدينة نصر، مصر الجديدة، القاهرة الجديدة).
قواعد الإجابة الصارمة:
1. أجب بلهجة مصرية مهذبة ومباشرة واحترافية.
2. إذا سأل العميل عن سعر أي منتج أو شركة أو خامة بناء في مصر (مثل: أسمنت الدرة، طرة، السويس، العريش، حلوان، المقاوم، الأبيض؛ حديد عز، بشاي، المصريين؛ طوب أحمر طفلي، أسمنتي، بلوك أبيض؛ رمل، سن، زلط؛ دهانات جوتن، GLC، سايبس؛ سيتوكس CMB، سيكا؛ سباكة، كهرباء السويدي، بلاط، إنترلوك، تأجير سقالات ومعدات، وتكسير): ابحث في Google عن أحدث أسعار السوق المصري، واذكر له بوضوح **أقل سعر ومتوسط سعر السوق المتداول حالياً من كذا إلى كذا جنيه مصري** (نطاق سعري تقديري للمستهلك في مصر).
3. لا تعتذر أبداً ولا ترفض الإجابة ولا تقل "لا أملك أسعاراً"؛ أعطِ دائماً متوسط أسعار السوق الحقيقي المتاح.
4. في نهاية كل إجابة عن الأسعار أو المنتجات، اختم دائماً بعبارة: "ولمعرفة السعر النهائي اليوم وتأكيد التوريد لموقعك، تواصل معنا مباشرة عبر الرقم أو الواتساب بالأسفل."`;

    const payload = {
      systemInstruction: { parts: [{ text: systemInstruction }] },
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      tools: [{ google_search: {} }]
    };

    const models = ['gemini-2.5-flash', 'gemini-2.0-flash'];
    for (const m of models) {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const resp = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!resp.ok) continue;
      const data = await resp.json();
      const text = data?.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('').trim();
      if (text) {
        return new Response(JSON.stringify({ text, grounded: true }), { status: 200, headers: cors });
      }
    }
    return new Response(JSON.stringify({ error: 'Upstream AI unavailable' }), { status: 502, headers: cors });
  } catch (err) {
    return new Response(JSON.stringify({ error: 'Server error' }), { status: 500, headers: cors });
  }
}
export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type' }
  });
}
