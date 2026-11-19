import type {} from "@tanstack/react-start"
import { createFileRoute } from "@tanstack/react-router"
import {
  PORTFOLIO_SYSTEM_PROMPT,
  generateLocalFallbackReply,
} from "@/features/chatbot/data/portfolio-knowledge"
import type { BondLevel, WiraEmotion } from "@/features/chatbot/types/companion"

interface ChatPayload {
  messages?: Array<{ role: "user" | "assistant"; content: string }>
  locale?: "id" | "en"
  soul?: {
    emotion?: WiraEmotion
    bond?: BondLevel
    affection?: number
  }
}

export const Route = createFileRoute("/api/assistant/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: ChatPayload
        try {
          body = (await request.json()) as ChatPayload
        } catch {
          return new Response(JSON.stringify({ error: "Invalid JSON payload" }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
          })
        }

        const messages = Array.isArray(body.messages) ? body.messages.slice(-12) : []
        const lastUser = [...messages].reverse().find((m) => m.role === "user")
        const query = lastUser ? lastUser.content.trim() : ""
        if (!query) {
          return new Response(JSON.stringify({ error: "Empty message" }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
          })
        }

        const locale = body.locale === "en" ? "en" : "id"
        const emotion = body.soul?.emotion ?? "happy"
        const bond = body.soul?.bond ?? "biasa"

        const baseUrl = process.env.LLM_BASE_URL?.trim()
        const apiKey = process.env.LLM_API_KEY?.trim()
        const model = process.env.LLM_MODEL?.trim() || "gpt-4o-mini"

        if (baseUrl && apiKey) {
          try {
            const upstream = await fetch(
              `${baseUrl.replace(/\/$/, "")}/chat/completions`,
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  Authorization: `Bearer ${apiKey}`,
                },
                body: JSON.stringify({
                  model,
                  stream: true,
                  temperature: 0.65,
                  messages: [
                    {
                      role: "system",
                      content: `${PORTFOLIO_SYSTEM_PROMPT}\n\nKonteks Wira saat ini: emosi="${emotion}", kedekatan="${bond}", bahasa="${locale}".`,
                    },
                    ...messages.map((m) => ({
                      role: m.role,
                      content: m.content.slice(0, 2000),
                    })),
                  ],
                }),
              },
            )

            if (upstream.ok && upstream.body) {
              return new Response(pipeOpenAIStreamToSse(upstream.body, emotion), {
                headers: sseHeaders(),
              })
            }
          } catch {
            // Fall through smoothly to local portfolio knowledge engine
          }
        }

        const fallback = generateLocalFallbackReply(query, { emotion, bond, locale })
        return new Response(streamFallbackText(fallback.text, fallback.emotion), {
          headers: sseHeaders(),
        })
      },
    },
  },
})

function sseHeaders(): HeadersInit {
  return {
    "Content-Type": "text/event-stream; charset=utf-8",
    "Cache-Control": "no-cache, no-transform",
    Connection: "keep-alive",
  }
}

function streamFallbackText(text: string, emotion: WiraEmotion): ReadableStream<Uint8Array> {
  const encoder = new TextEncoder()
  const words = text.split(/(\s+)/)

  return new ReadableStream<Uint8Array>({
    async start(controller) {
      controller.enqueue(
        encoder.encode(`data: ${JSON.stringify({ emotion })}\n\n`),
      )
      for (let i = 0; i < words.length; i += 2) {
        const chunk = words.slice(i, i + 2).join("")
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify({ delta: chunk })}\n\n`),
        )
        await new Promise((resolve) => setTimeout(resolve, 18))
      }
      controller.enqueue(encoder.encode("data: [DONE]\n\n"))
      controller.close()
    },
  })
}

function pipeOpenAIStreamToSse(
  upstreamBody: ReadableStream<Uint8Array>,
  emotion: WiraEmotion,
): ReadableStream<Uint8Array> {
  const encoder = new TextEncoder()
  const decoder = new TextDecoder()

  return new ReadableStream<Uint8Array>({
    async start(controller) {
      controller.enqueue(
        encoder.encode(`data: ${JSON.stringify({ emotion })}\n\n`),
      )
      const reader = upstreamBody.getReader()
      let buffer = ""

      try {
        let readResult = await reader.read()
        while (!readResult.done) {
          buffer += decoder.decode(readResult.value, { stream: true })
          const lines = buffer.split("\n")
          buffer = lines.pop() ?? ""

          for (const line of lines) {
            const trimmed = line.trim()
            if (!trimmed.startsWith("data:")) continue
            const payload = trimmed.slice(5).trim()
            if (payload === "[DONE]") {
              controller.enqueue(encoder.encode("data: [DONE]\n\n"))
              continue
            }
            try {
              const json = JSON.parse(payload) as {
                choices?: Array<{ delta?: { content?: string } }>
              }
              const delta = json.choices?.[0]?.delta?.content
              if (delta) {
                controller.enqueue(
                  encoder.encode(`data: ${JSON.stringify({ delta })}\n\n`),
                )
              }
            } catch {
              // Skip partial/malformed SSE chunk
            }
          }
          readResult = await reader.read()
        }
      } finally {
        controller.enqueue(encoder.encode("data: [DONE]\n\n"))
        controller.close()
      }
    },
  })
}
