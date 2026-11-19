"use client"

import * as React from "react"
import { generateLocalFallbackReply } from "../data/portfolio-knowledge"
import type {
  BondLevel,
  ChatMessage,
  CompanionActivity,
  WiraEmotion,
} from "../types/companion"

export interface UseCompanionChatOptions {
  locale: "id" | "en"
  emotion: WiraEmotion
  bond: BondLevel
  affection: number
  onActivityChange?: (activity: CompanionActivity) => void
  onEmotionSuggested?: (emotion: WiraEmotion) => void
}

export function useCompanionChat({
  locale,
  emotion,
  bond,
  affection,
  onActivityChange,
  onEmotionSuggested,
}: UseCompanionChatOptions) {
  const [messages, setMessages] = React.useState<ChatMessage[]>(() => [
    {
      id: "wira-welcome",
      role: "assistant",
      createdAt: 0,
      emotion: "greeting",
      content:
        locale === "id"
          ? "Salam hangat! Saya **Wira**, pendamping wayang di *The Living Archipelago*. Ada yang ingin ditanyakan tentang Ferdinand, proyeknya, atau mau saya antar berkeliling?"
          : "Warm greetings! I'm **Wira**, the wayang companion of *The Living Archipelago*. Feel free to ask about Ferdinand, his works, or start a guided tour.",
    },
  ])
  const [isLoading, setIsLoading] = React.useState(false)
  const abortRef = React.useRef<AbortController | null>(null)

  React.useEffect(() => {
    setMessages((prev) =>
      prev.map((m) =>
        m.id === "wira-welcome"
          ? {
              ...m,
              content:
                locale === "id"
                  ? "Salam hangat! Saya **Wira**, pendamping wayang di *The Living Archipelago*. Ada yang ingin ditanyakan tentang Ferdinand, proyeknya, atau mau saya antar berkeliling?"
                  : "Warm greetings! I'm **Wira**, the wayang companion of *The Living Archipelago*. Feel free to ask about Ferdinand, his works, or start a guided tour.",
            }
          : m,
      ),
    )
  }, [locale])

  const sendMessage = React.useCallback(
    async (rawText: string) => {
      const content = rawText.trim()
      if (!content || isLoading) return

      abortRef.current?.abort()
      const controller = new AbortController()
      abortRef.current = controller

      const now = Date.now()
      const userMsg: ChatMessage = {
        id: `user-${now}`,
        role: "user",
        content,
        createdAt: now,
      }
      const assistantId = `wira-${now + 1}`

      setMessages((prev) => [
        ...prev,
        userMsg,
        { id: assistantId, role: "assistant", content: "", createdAt: now + 1 },
      ])
      setIsLoading(true)
      onActivityChange?.("thinking")

      try {
        const res = await fetch("/api/assistant/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            messages: [...messages, userMsg].map((m) => ({
              role: m.role,
              content: m.content,
            })),
            locale,
            soul: { emotion, bond, affection },
          }),
        })

        if (!res.ok || !res.body) {
          throw new Error(`HTTP ${res.status}`)
        }

        const reader = res.body.getReader()
        const decoder = new TextDecoder()
        let buffer = ""
        let startedSpeaking = false

        let readResult = await reader.read()
        while (!readResult.done) {
          const { value } = readResult
          buffer += decoder.decode(value, { stream: true })
          const lines = buffer.split("\n")
          buffer = lines.pop() ?? ""

          for (const line of lines) {
            const trimmed = line.trim()
            if (!trimmed.startsWith("data:")) continue
            const raw = trimmed.slice(5).trim()
            if (raw === "[DONE]") continue

            try {
              const parsed = JSON.parse(raw) as {
                delta?: string
                emotion?: WiraEmotion
              }
              if (parsed.emotion) {
                onEmotionSuggested?.(parsed.emotion)
              }
              if (parsed.delta) {
                if (!startedSpeaking) {
                  startedSpeaking = true
                  onActivityChange?.("speaking")
                }
                setMessages((prev) =>
                  prev.map((m) =>
                    m.id === assistantId
                      ? { ...m, content: m.content + parsed.delta }
                      : m,
                  ),
                )
              }
            } catch {
              // Ignore malformed SSE line
            }
          }
          readResult = await reader.read()
        }
      } catch (err) {
        if ((err as Error).name === "AbortError") return

        const fallback = generateLocalFallbackReply(content, {
          emotion,
          bond,
          locale,
        })
        onActivityChange?.("speaking")
        onEmotionSuggested?.(fallback.emotion)
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId ? { ...m, content: fallback.text } : m,
          ),
        )
      } finally {
        setIsLoading(false)
        onActivityChange?.("idle")
      }
    },
    [
      affection,
      bond,
      emotion,
      isLoading,
      locale,
      messages,
      onActivityChange,
      onEmotionSuggested,
    ],
  )

  return {
    messages,
    isLoading,
    sendMessage,
  }
}
