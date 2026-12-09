
import { ShieldCheck, X } from "lucide-react";
import { Notice } from "../../types";
import { cx } from "../../lib/utils";

type NoticeBannerProps = {
  notice: Exclude<Notice, null>;
  onDismiss: () => void;
};

export default function NoticeBanner({
  notice,
  onDismiss,
}: NoticeBannerProps) {
  const isSuccess = notice.tone === "success";

  return (
    <div
      className={cx(
        "mb-[18px] -mt-4 flex items-center gap-[9px] rounded-[9px] px-3 py-[11px] text-[12.5px]",
        isSuccess
          ? "bg-emerald-400/10 text-emerald-200"
          : "bg-rose-400/10 text-rose-200",
      )}
      role="status"
    >
      {isSuccess ? (
        <ShieldCheck size={17} />
      ) : (
        <X size={17} />
      )}

      <span>{notice.text}</span>

      <button
        type="button"
        className="ml-auto grid place-items-center text-current"
        aria-label="Dismiss message"
        onClick={onDismiss}
      >
        <X size={16} />
      </button>
    </div>
  );
}
