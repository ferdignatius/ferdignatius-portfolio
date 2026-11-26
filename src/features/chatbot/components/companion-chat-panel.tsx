"use client"

import * as React from "react"
import { Compass, EyeOff, Send, X } from "lucide-react"
import { CompanionPanelSurface } from "@/components/refined"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Textarea } from "@/components/ui/textarea"
import type { ChatMessage, CompanionPrefs } from "../types/companion"
import { WiraFaceIcon } from "./companion-mascot-rive"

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
      <div className="flex items-center justify-between gap-2 border-b border-foreground/10 px-4 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex size-8 shrink-0 items-center justify-center">
            <WiraFaceIcon className="size-8" />
          </div>
          <div className="flex min-w-0 flex-col gap-0.5">
            <span className="font-display text-lg font-medium leading-none text-foreground">
              Wira
            </span>
            {isLoading && (
              <span className="truncate font-mono text-xs leading-none text-muted-foreground">
                {isId ? "Menyusun jawaban" : "Writing reply"}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon-sm"
            className="size-11 sm:size-9"
            onClick={() => onUpdatePrefs({ isHidden: true })}
            aria-label={isId ? "Sembunyikan Wira" : "Hide Wira"}
            title={isId ? "Sembunyikan Wira" : "Hide Wira"}
          >
            <EyeOff className="size-4 text-muted-foreground" strokeWidth={1.5} />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            className="size-11 sm:size-9"
            onClick={onClose}
            aria-label={isId ? "Tutup obrolan" : "Close chat"}
          >
            <X className="size-4 text-muted-foreground" strokeWidth={1.5} />
          </Button>
        </div>
      </div>

      {/* Messages */}
      <ScrollArea className="min-h-0 flex-1 overflow-hidden px-4 py-3">
        <div className="flex flex-col gap-3">
          {/* Quick Guided Tour bar — shown at the start of the chat, scrolls with messages */}
          <div className="flex items-center justify-between gap-3 rounded-xl border border-foreground/10 bg-muted/40 px-3 py-2">
            <span className="font-mono text-xs text-muted-foreground">
              {isId ? "Tur Portofolio" : "Portfolio Tour"}
            </span>
            <Button
              variant="outline"
              size="xs"
              onClick={onStartTour}
              className="h-8 gap-2 rounded-full border-foreground/15 px-3 text-xs font-normal text-foreground"
            >
              <Compass className="size-4 text-muted-foreground" strokeWidth={1.5} />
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
                      ? "max-w-[85%] rounded-2xl rounded-br-sm bg-forest-ink px-4 py-3 text-[13px] leading-relaxed text-soft-ivory"
                      : "max-w-[88%] rounded-2xl rounded-bl-sm border border-foreground/10 bg-background/70 px-4 py-3 text-[13px] leading-relaxed text-foreground"
                  }
                >
                  {msg.content ? (
                    <FormattedMessage text={msg.content} />
                  ) : (
                    <span className="font-mono text-xs text-muted-foreground">
                      {isId ? "Menyusun jawaban" : "Thinking"}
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
      <div className="flex flex-nowrap items-center gap-2 overflow-x-auto border-t border-foreground/10 px-4 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {quickPrompts.map((prompt) => (
          <button
            key={prompt}
            type="button"
            disabled={isLoading}
            onClick={() => onSendMessage(prompt)}
            className="min-h-8 shrink-0 whitespace-nowrap rounded-full border border-foreground/15 bg-background/60 px-3 py-1 text-xs text-foreground/85 transition-colors hover:border-foreground/30 hover:bg-background/90 hover:text-foreground active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-antique-gold disabled:opacity-50"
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
              ? "Tulis pertanyaan untuk Wira"
              : "Ask Wira"
          }
          className="min-h-11 max-h-24 resize-none rounded-xl px-3 py-3 text-[13px]"
        />
        <Button
          type="submit"
          size="icon"
          disabled={!input.trim() || isLoading}
          aria-label={isId ? "Kirim pesan" : "Send message"}
          className="size-11 shrink-0 rounded-xl bg-terracotta text-soft-ivory hover:bg-terracotta/90 active:scale-[0.98]"
        >
          <Send className="size-4" strokeWidth={1.5} />
        </Button>
      </form>
    </CompanionPanelSurface>
  )
}

/**
 * Safe inline formatter supporting paragraphs, **bold**, and `code`
 * without using dangerouslySetInnerHTML.
 */
function FormattedMessage({ text }: { text: string }) {
  const lines = text.split("\n")
  return (
    <div className="flex flex-col gap-2">
      {lines.map((line, i) => (
        <p key={i} className="whitespace-pre-wrap break-words">
          {renderInlineTokens(line)}
        </p>
      ))}
    </div>
  )
}

function renderInlineTokens(line: string): React.ReactNode[] {
  const tokens = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g)
  return tokens.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-medium">
          {part.slice(2, -2)}
        </strong>
      )
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={idx}
          className="rounded bg-muted px-1 py-0.5 font-mono text-xs"
        >
          {part.slice(1, -1)}
        </code>
      )
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>
  })
}
