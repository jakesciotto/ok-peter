"use client";

import { useState } from "react";

export function ContactForm() {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    setError("");

    const form = e.target;
    const data = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      message: form.message.value.trim(),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (!res.ok) {
        setError(result.error || "Something went wrong.");
        setStatus("error");
        return;
      }

      setStatus("sent");
      form.reset();
    } catch {
      setError("Failed to send. Please try again.");
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-xl">
      <div>
        <label
          htmlFor="name"
          className="block font-mono text-xs tracking-widest text-white/50 mb-2"
        >
          NAME *
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 font-mono text-sm text-white placeholder:text-white/20 outline-none focus:border-white/30 transition-colors duration-300"
          placeholder="Your name"
        />
      </div>

      <div>
        <label
          htmlFor="email"
          className="block font-mono text-xs tracking-widest text-white/50 mb-2"
        >
          EMAIL *
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 font-mono text-sm text-white placeholder:text-white/20 outline-none focus:border-white/30 transition-colors duration-300"
          placeholder="your@email.com"
        />
      </div>

      <div>
        <label
          htmlFor="message"
          className="block font-mono text-xs tracking-widest text-white/50 mb-2"
        >
          MESSAGE *
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 font-mono text-sm text-white placeholder:text-white/20 outline-none focus:border-white/30 transition-colors duration-300 resize-none"
          placeholder="What's on your mind?"
        />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="font-mono text-xs tracking-widest border border-white/20 px-8 py-3 rounded-sm hover:bg-white/10 hover:border-white/40 transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
      >
        {status === "sending" ? "SENDING..." : "SEND_MESSAGE"}
      </button>

      {status === "sent" && (
        <p className="font-mono text-xs tracking-widest text-green-400">
          MESSAGE_SENT -- Thank you.
        </p>
      )}

      {status === "error" && (
        <p className="font-mono text-xs tracking-widest text-red-400">
          ERROR -- {error}
        </p>
      )}
    </form>
  );
}
