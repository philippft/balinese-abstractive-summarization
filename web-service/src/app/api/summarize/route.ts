import { NextResponse } from "next/server";

const DEFAULT_SPACE_URL = "https://ardypotter0-balisum-space.hf.space";
const API_NAME = "_infer";

const GOTO_MODEL_ID = "GoToCompany/gemma3-27b-cpt-gotoai-v3-instruct";
const DEFAULT_GOTO_API_URL = `https://router.huggingface.co/hf-inference/models/${GOTO_MODEL_ID}`;

type SummarizeRequestBody = {
  text?: unknown;
  model?: unknown;
};

function parseSseResult(sseText: string): { summary?: string; error?: string } {
  const lines = sseText.split(/\r?\n/);
  let currentEvent = "";

  for (const line of lines) {
    if (line.startsWith("event:")) {
      currentEvent = line.slice(6).trim();
    } else if (line.startsWith("data:")) {
      const rawData = line.slice(5).trim();
      if (currentEvent === "error") {
        return { error: rawData || "Model mengembalikan error." };
      }
      if (currentEvent === "complete") {
        try {
          const parsed = JSON.parse(rawData) as unknown;
          if (Array.isArray(parsed) && typeof parsed[0] === "string") {
            return { summary: parsed[0].trim() };
          }
          if (typeof parsed === "string") {
            return { summary: parsed.trim() };
          }
        } catch {
          if (rawData) {
            return { summary: rawData };
          }
        }
      }
    }
  }

  return { error: "Format respons dari Gradio Space tidak dikenali." };
}

async function summarizeWithBestModel(text: string, hfToken?: string) {
  const spaceUrl = (process.env.GRADIO_SPACE_URL || DEFAULT_SPACE_URL).replace(
    /\/+$/,
    "",
  );
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (hfToken) {
    headers.Authorization = `Bearer ${hfToken}`;
  }

  const callResponse = await fetch(`${spaceUrl}/gradio_api/call/${API_NAME}`, {
    method: "POST",
    headers,
    body: JSON.stringify({
      data: [text, 256, 4, 0.85],
    }),
  });

  if (!callResponse.ok) {
    const errText = await callResponse.text().catch(() => "");
    return NextResponse.json(
      { error: errText || `Gradio Space error (${callResponse.status}).` },
      { status: callResponse.status },
    );
  }

  const callData = (await callResponse.json().catch(() => null)) as {
    event_id?: string;
  } | null;

  if (!callData?.event_id) {
    return NextResponse.json(
      { error: "Gradio Space tidak mengembalikan event_id." },
      { status: 502 },
    );
  }

  const resultResponse = await fetch(
    `${spaceUrl}/gradio_api/call/${API_NAME}/${callData.event_id}`,
    {
      method: "GET",
      headers: hfToken ? { Authorization: `Bearer ${hfToken}` } : undefined,
    },
  );

  if (!resultResponse.ok) {
    const errText = await resultResponse.text().catch(() => "");
    return NextResponse.json(
      {
        error:
          errText ||
          `Gagal mengambil hasil dari Gradio Space (${resultResponse.status}).`,
      },
      { status: resultResponse.status },
    );
  }

  const sseText = await resultResponse.text();
  const parsed = parseSseResult(sseText);

  if (parsed.error || !parsed.summary) {
    return NextResponse.json(
      { error: parsed.error || "Model tidak mengembalikan hasil ringkasan." },
      { status: 502 },
    );
  }

  return NextResponse.json({ summary: parsed.summary });
}

async function summarizeWithGoToModel(text: string, hfToken?: string) {
  if (!hfToken) {
    return NextResponse.json(
      { error: "HF_TOKEN belum dikonfigurasi untuk memanggil model GoTo." },
      { status: 500 },
    );
  }

  const gotoUrl = process.env.GOTO_API_URL || DEFAULT_GOTO_API_URL;
  const prompt = `<start_of_turn>user
Ringkas teks bahasa Bali berikut secara abstraktif menjadi paragraf yang singkat, padat, dan jelas dalam bahasa Bali:

${text}<end_of_turn>
<start_of_turn>model
`;

  const hfResponse = await fetch(gotoUrl, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${hfToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      inputs: prompt,
      parameters: {
        max_new_tokens: 256,
        temperature: 0.3,
        do_sample: false,
        return_full_text: false,
      },
      options: {
        wait_for_model: true,
      },
    }),
  });

  const data = await hfResponse.json().catch(() => null);

  if (!hfResponse.ok) {
    const message =
      data &&
      typeof data === "object" &&
      "error" in data &&
      typeof data.error === "string"
        ? data.error
        : `GoTo Model API error (${hfResponse.status})`;
    return NextResponse.json({ error: message }, { status: hfResponse.status });
  }

  let summary = "";
  if (Array.isArray(data) && data.length > 0) {
    const first = data[0];
    if (typeof first?.generated_text === "string") {
      summary = first.generated_text.trim();
    } else if (typeof first?.summary_text === "string") {
      summary = first.summary_text.trim();
    }
  } else if (data && typeof data === "object") {
    if ("generated_text" in data && typeof data.generated_text === "string") {
      summary = data.generated_text.trim();
    } else if ("summary_text" in data && typeof data.summary_text === "string") {
      summary = data.summary_text.trim();
    }
  }

  if (!summary) {
    return NextResponse.json(
      { error: "Model GoTo tidak mengembalikan hasil ringkasan." },
      { status: 502 },
    );
  }

  return NextResponse.json({ summary });
}

export async function POST(request: Request) {
  let body: SummarizeRequestBody;
  try {
    body = (await request.json()) as SummarizeRequestBody;
  } catch {
    return NextResponse.json(
      { error: "Format request tidak valid." },
      { status: 400 },
    );
  }

  const text = typeof body.text === "string" ? body.text.trim() : "";
  if (!text) {
    return NextResponse.json(
      { error: "Teks yang akan diringkas tidak boleh kosong." },
      { status: 400 },
    );
  }

  const model = body.model === "goto" ? "goto" : "best";
  const hfToken = process.env.HF_TOKEN;

  try {
    if (model === "goto") {
      return await summarizeWithGoToModel(text, hfToken);
    }
    return await summarizeWithBestModel(text, hfToken);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Gagal memproses ringkasan.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
