"use client"

import * as React from "react"
import { Compass, EyeOff, Send, Sparkles, X } from "lucide-react"
import { CompanionPanelSurface } from "@/components/refined"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Textarea } from "@/components/ui/textarea"
import type { ChatMessage, CompanionPrefs } from "../types/companion"

export interface CompanionChatPanelProps {
  locale: "id" | "en"
  messages: ChatMessage[]
  isLoading: boolean
  prefs: CompanionPrefs
  onSendMessage: (text: string) => void
  onStartTour: () => void
  onUpdatePrefs: (patch: Partial<CompanionPrefs>) => void
  onResetPosition: () => void
  onClose: () => void
}

export function CompanionChatPanel({
  locale,
  messages,
  isLoading,
  onSendMessage,
  onStartTour,
  onUpdatePrefs,
  onClose,
}: CompanionChatPanelProps) {
  const isId = locale === "id"
  const [input, setInput] = React.useState("")
  const endRef = React.useRef<HTMLDivElement | null>(null)

  React.useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" })
  }, [messages, isLoading])

  const quickPrompts = isId
    ? [
      "Siapa Ferdinand?",
      "Tunjukkan proyek terbaik",
      "Ceritakan filosofi Wayang",
      "Cara menghubungi / CV",
    ]
    : [
      "Who is Ferdinand?",
      "Featured projects",
      "Wayang philosophy",
      "Contact & CV",
    ]

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault()
    if (!input.trim() || isLoading) return
    onSendMessage(input)
    setInput("")
  }

  return (
    <CompanionPanelSurface
      role="dialog"
      aria-label={isId ? "Percakapan dengan Wira" : "Chat with Wira"}
      className="h-[min(520px,72dvh)] w-[min(380px,calc(100vw-24px))]"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2 border-b border-antique-gold/20 px-4 py-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-forest-ink text-soft-ivory">
            <Sparkles className="size-4 text-antique-gold" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-display text-lg font-semibold leading-none tracking-tight">
              Wira
            </span>
            {isLoading && (
              <span className="truncate font-mono text-[10px] text-muted-foreground">
                {isId ? "Sedang merangkai jawaban..." : "Composing reply..."}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-0.5">
          <Button
            variant="ghost"
            size="icon-sm"
            className="min-h-[44px] min-w-[44px] sm:size-9"
            onClick={() => onUpdatePrefs({ isHidden: true })}
            aria-label={isId ? "Sembunyikan Wira" : "Hide Wira"}
            title={isId ? "Sembunyikan Wira" : "Hide Wira"}
          >
            <EyeOff />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            className="min-h-[44px] min-w-[44px] sm:size-9"
            onClick={onClose}
            aria-label={isId ? "Tutup obrolan" : "Close chat"}
          >
            <X />
          </Button>
        </div>
      </div>

      {/* Messages */}
      <ScrollArea className="min-h-0 flex-1 overflow-hidden px-4 py-3">
        <div className="flex flex-col gap-3">
          {/* Quick Guided Tour bar — shown at the start of the chat, scrolls with messages */}
          <div className="flex items-center justify-between gap-2 rounded-xl border border-border/50 bg-muted/40 px-3 py-2">
            <span className="font-mono text-[11px] text-muted-foreground">
              {isId ? "Panduan Nusantara" : "Archipelago Guide"}
            </span>
            <Button
              variant="outline"
              size="xs"
              onClick={onStartTour}
              className="h-7 gap-1.5 rounded-full border-antique-gold/40 text-[11px]"
            >
              <Compass className="size-3 text-terracotta" />
              <span>{isId ? "Ajak Keliling" : "Guided Tour"}</span>
            </Button>
          </div>

          {messages.map((msg) => {
            const isUser = msg.role === "user"
            return (
              <div
                key={msg.id}
                className={
                  isUser ? "flex justify-end" : "flex justify-start"
                }
              >
                <div
                  className={
                    isUser
                      ? "max-w-[85%] rounded-2xl rounded-br-sm bg-forest-ink px-3.5 py-2.5 text-xs leading-relaxed text-soft-ivory"
                      : "max-w-[88%] rounded-2xl rounded-bl-sm border border-border/70 bg-background/70 px-3.5 py-2.5 text-xs leading-relaxed text-foreground"
                  }
                >
                  {msg.content ? (
                    <FormattedMessage text={msg.content} />
                  ) : (
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {isId ? "Merangkai..." : "Thinking..."}
                    </span>
                  )}
                </div>
              </div>
            )
          })}
          <div ref={endRef} />
        </div>
      </ScrollArea>

      {/* Quick Prompts */}
      <div className="flex flex-nowrap items-center gap-1.5 overflow-x-auto border-t border-border/40 px-3.5 pt-2.5 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {quickPrompts.map((prompt) => (
          <button
            key={prompt}
            type="button"
            disabled={isLoading}
            onClick={() => onSendMessage(prompt)}
            className="shrink-0 whitespace-nowrap rounded-full border border-antique-gold/30 bg-background/60 px-2.5 py-1 text-[11px] text-foreground/85 transition-colors hover:border-terracotta/50 hover:text-terracotta disabled:opacity-50"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Composer */}
      <form
        onSubmit={handleSubmit}
        className="flex items-end gap-2 p-3"
      >
        <Textarea
          rows={1}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault()
              handleSubmit()
            }
          }}
          placeholder={
            isId
              ? "Tanya Wira tentang Ferdinand..."
              : "Ask Wira about Ferdinand..."
          }
          className="min-h-[44px] max-h-24 resize-none rounded-xl text-xs"
        />
        <Button
          type="submit"
          size="icon"
          disabled={!input.trim() || isLoading}
          aria-label={isId ? "Kirim pesan" : "Send message"}
          className="min-h-[44px] min-w-[44px] shrink-0 rounded-xl bg-terracotta text-soft-ivory hover:bg-terracotta/90"
        >
          <Send />
        </Button>
      </form>
    </CompanionPanelSurface>
  )
}

/**
 * Safe inline formatter supporting paragraphs, **bold**, *italic*, and `code`
 * without using dangerouslySetInnerHTML.
 */
function FormattedMessage({ text }: { text: string }) {
  const lines = text.split("\n")
  return (
    <div className="flex flex-col gap-1.5">
      {lines.map((line, i) => (
        <p key={i} className="whitespace-pre-wrap break-words">
          {renderInlineTokens(line)}
        </p>
      ))}
    </div>
  )
}

function renderInlineTokens(line: string): React.ReactNode[] {
  const tokens = line.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g)
  return tokens.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold">
          {part.slice(2, -2)}
        </strong>
      )
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return (
        <em key={idx} className="italic">
          {part.slice(1, -1)}
        </em>
      )
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={idx}
          className="rounded bg-muted px-1 py-0.5 font-mono text-[11px]"
        >
          {part.slice(1, -1)}
        </code>
      )
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>
  })
}
