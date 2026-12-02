import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MessageCircle, Send, X } from "lucide-react";

export function FloatingChatbot() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");

  return (
    <div className="fixed bottom-5 right-5 z-50 sm:bottom-7 sm:right-7">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            className="mb-3 w-[min(340px,calc(100vw-40px))] overflow-hidden rounded-2xl border border-white/10 bg-[#151214]/95 text-white shadow-[0_28px_90px_rgba(0,0,0,.55)] backdrop-blur-xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div>
                <p className="text-sm font-semibold">ADITI Assistant</p>
                <p className="mt-0.5 text-[11px] text-white/50">Business solutions desk</p>
              </div>
              <button onClick={() => setOpen(false)} aria-label="Close chat" className="p-2 text-white/60 hover:text-white">
                <X className="size-4" />
              </button>
            </div>
            <div className="p-5">
              <p className="rounded-xl bg-white/[0.06] p-4 text-sm leading-6 text-white/75">
                How can we help with your business transformation?
              </p>
              <div className="mt-4 flex gap-2">
                <input
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Type a message"
                  className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm text-white outline-none placeholder:text-white/35 focus:border-[#d82a4e]"
                />
                <button aria-label="Send message" onClick={() => setMessage("")} className="grid size-11 place-items-center rounded-xl bg-[#b51435] text-white">
                  <Send className="size-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.button
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => setOpen(!open)}
        aria-label="Open ADITI chat"
        className="ml-auto grid size-14 place-items-center rounded-full border border-white/20 bg-gradient-to-br from-[#d12a4c] to-[#8d0925] text-white shadow-[0_18px_45px_rgba(112,0,24,.45),inset_0_1px_0_rgba(255,255,255,.25)]"
      >
        <MessageCircle className="size-5" />
      </motion.button>
    </div>
  );
}
