import { ShieldCheck, X } from "lucide-react";
import { Notice } from "../../types";
import { cx } from "../../lib/utils";
import { AnimatePresence, motion } from "motion/react";

type NoticeBannerProps = {
  notice: Exclude<Notice, null>;
  onDismiss: () => void;
};

export default function NoticeBanner({ notice, onDismiss }: NoticeBannerProps) {
  const isSuccess = notice.tone === "success";

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className={cx(
          "mb-5 -mt-3 flex items-center gap-2.5 rounded-xl border px-3.5 py-3 text-sm shadow-[0_12px_28px_#02061720]",
          isSuccess
            ? "border-emerald-300/15 bg-emerald-400/10 text-emerald-100"
            : "border-rose-300/15 bg-rose-400/10 text-rose-100",
        )}
        role="status"
      >
        {isSuccess ? <ShieldCheck size={17} /> : <X size={17} />}

        <span>{notice.text}</span>

        <button
          type="button"
          className="ml-auto grid size-8 place-items-center rounded-lg text-current transition hover:bg-white/10"
          aria-label="Dismiss message"
          onClick={onDismiss}
        >
          <X size={16} />
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
