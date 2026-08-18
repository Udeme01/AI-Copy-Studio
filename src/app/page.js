"use client";
import { useState, useRef } from "react";

const EXAMPLES = [
  {
    tag: "ELECTRONICS",
    text: "Wireless noise-cancelling headphones with 30-hour battery life, foldable design, and a carrying case",
  },
  {
    tag: "HOME",
    text: "Handmade ceramic mug with a matte glaze finish, microwave and dishwasher safe",
  },
  {
    tag: "FASHION",
    text: "Minimalist leather backpack with a padded laptop sleeve and water-resistant fabric",
  },
];

export default function Generator() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const textareaRef = useRef(null);

  async function handleGenerate() {
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        body: JSON.stringify({ input }),
      });
      const data = await res.json();
      setOutput(data.result);
    } catch (e) {
      setOutput("Something went wrong. Try again.");
    }
    setLoading(false);
  }

  function fillExample(text) {
    setInput(text);
    textareaRef.current?.focus();
  }

  const wordCount = output ? output.trim().split(/\s+/).length : 0;

  return (
    <main
      className="min-h-screen w-full px-6 py-16"
      style={{ backgroundColor: "#F3F0E6", color: "#23303D" }}
    >
      <div className="max-w-2xl mx-auto">
        {/* Eyebrow */}
        <div
          className="text-xs tracking-[0.2em] mb-3"
          style={{
            fontFamily: "var(--font-space-mono), monospace",
            color: "#C98A2C",
          }}
        >
          AI COPY STUDIO
        </div>

        {/* Headline */}
        <h1
          className="text-4xl sm:text-5xl mb-3 leading-tight"
          style={{ fontFamily: "var(--font-fraunces), serif", fontWeight: 600 }}
        >
          Describe it.
          <br />
          We&apos;ll write it.
        </h1>
        <p
          className="mb-10 text-base"
          style={{
            color: "#5C6B75",
            fontFamily: "var(--font-inter), sans-serif",
          }}
        >
          Give it a rough product description — get back a copy that&apos;s
          ready to sell.
        </p>

        {/* Input card */}
        <div
          className="rounded-2xl p-1 mb-4 transition-shadow"
          style={{
            backgroundColor: "#FFFFFF",
            border: "1.5px solid #23303D14",
            boxShadow: input
              ? "0 0 0 3px #C98A2C22"
              : "0 1px 2px rgba(35,48,61,0.04)",
          }}
        >
          <textarea
            ref={textareaRef}
            className="w-full resize-none p-4 rounded-xl outline-none bg-transparent"
            style={{
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "15px",
              color: "#23303D",
            }}
            rows={4}
            placeholder="e.g. A stainless steel water bottle that keeps drinks cold for 24 hours…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </div>

        {/* Generate button */}
        <button
          onClick={handleGenerate}
          disabled={loading || !input}
          className="mb-10 px-6 py-3 rounded-full font-medium transition-transform active:scale-95 disabled:opacity-40 disabled:active:scale-100"
          style={{
            backgroundColor: "#23303D",
            color: "#F3F0E6",
            fontFamily: "var(--font-inter), sans-serif",
          }}
        >
          {loading ? "Writing…" : "Generate copy →"}
        </button>

        {/* Example cards */}
        <div className="mb-12">
          <div
            className="text-xs tracking-[0.15em] mb-4"
            style={{
              fontFamily: "var(--font-space-mono), monospace",
              color: "#8A9A8E",
            }}
          >
            OR TRY ONE OF THESE
          </div>
          <div className="grid sm:grid-cols-3 gap-3">
            {EXAMPLES.map((ex, i) => (
              <button
                key={i}
                onClick={() => fillExample(ex.text)}
                className="text-left p-4 rounded-lg transition-transform hover:-translate-y-0.5"
                style={{
                  backgroundColor: "#FFFFFF",
                  border: "1px solid #23303D14",
                  transform: `rotate(${i === 1 ? 0 : i === 0 ? -1 : 1}deg)`,
                  boxShadow: "0 1px 3px rgba(35,48,61,0.06)",
                }}
              >
                <div
                  className="text-[10px] tracking-[0.15em] mb-2"
                  style={{
                    fontFamily: "var(--font-space-mono), monospace",
                    color: "#C98A2C",
                  }}
                >
                  {ex.tag}
                </div>
                <div
                  className="text-sm leading-snug"
                  style={{
                    fontFamily: "var(--font-inter), sans-serif",
                    color: "#5C6B75",
                  }}
                >
                  {ex.text}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Output */}
        {(loading || output) && (
          <div
            className="rounded-2xl p-6 relative"
            style={{
              backgroundColor: "#FFFFFF",
              border: "1px solid #23303D14",
              boxShadow: "0 4px 16px rgba(35,48,61,0.06)",
            }}
          >
            <div className="flex items-center justify-between mb-4">
              <span
                className="text-[10px] tracking-[0.2em] px-2 py-1 rounded"
                style={{
                  fontFamily: "var(--font-space-mono), monospace",
                  backgroundColor: "#C98A2C",
                  color: "#FFF9EF",
                }}
              >
                DRAFT
              </span>
              {output && !loading && (
                <span
                  className="text-xs"
                  style={{
                    fontFamily: "var(--font-space-mono), monospace",
                    color: "#8A9A8E",
                  }}
                >
                  {wordCount} words
                </span>
              )}
            </div>

            {loading ? (
              <div className="space-y-2 animate-pulse">
                <div
                  className="h-3 rounded"
                  style={{ backgroundColor: "#23303D0F", width: "70%" }}
                />
                <div
                  className="h-3 rounded"
                  style={{ backgroundColor: "#23303D0F" }}
                />
                <div
                  className="h-3 rounded"
                  style={{ backgroundColor: "#23303D0F", width: "85%" }}
                />
              </div>
            ) : (
              <p
                className="whitespace-pre-wrap leading-relaxed text-[15px]"
                style={{
                  fontFamily: "var(--font-inter), sans-serif",
                  color: "#23303D",
                }}
              >
                {output}
              </p>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
