import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import type { DnsProfile } from "../../../../../shared/types";
import { cx } from "../lib/utils";

type Props = {
  profile?: DnsProfile;
  onClose: () => void;
  onSave: (profile: Omit<DnsProfile, "id"> & { id?: string }) => Promise<void>;
};

const accents: DnsProfile["accent"][] = ["violet", "cyan", "emerald", "amber"];
const accentColors: Record<DnsProfile["accent"], string> = {
  violet: "bg-[#8ba9c9]",
  cyan: "bg-cyan-400",
  emerald: "bg-emerald-400",
  amber: "bg-amber-400",
};

export function ProfileDialog({ profile, onClose, onSave }: Props) {
  const [name, setName] = useState(profile?.name ?? "");
  const [primary, setPrimary] = useState(profile?.primary ?? "");
  const [secondary, setSecondary] = useState(profile?.secondary ?? "");
  const [accent, setAccent] = useState<DnsProfile["accent"]>(
    profile?.accent ?? "violet",
  );
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    dialogRef.current?.focus();
  }, []);
  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      await onSave({ id: profile?.id, name, primary, secondary, accent });
      onClose();
    } catch (cause) {
      setError(
        cause instanceof Error ? cause.message : "Could not save this profile.",
      );
    } finally {
      setSaving(false);
    }
  }

  const fieldClass =
    "min-h-[40px] w-full rounded-lg border border-[#344253] bg-[#0d121a] px-[11px] text-[13px] text-[#e8edf5] outline-none transition placeholder:text-[#68798d] focus:border-[#6686a6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8ba9c9]";
  const labelClass = "grid gap-[7px] text-xs font-semibold text-[#b7c4d2]";

  return (
    <div
      className="fixed inset-0 z-20 grid place-items-center overflow-y-auto bg-[#05080dcc] p-6 backdrop-blur-[3px]"
      role="presentation"
      onMouseDown={onClose}
    >
      <div
        className="w-full max-w-[510px] rounded-[15px] border border-[#344253] bg-[#151d28] shadow-[0_30px_90px_#00000080] outline-none"
        role="dialog"
        aria-modal="true"
        aria-labelledby="profile-title"
        tabIndex={-1}
        ref={dialogRef}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-6 px-6 pb-[18px] pt-6">
          <div>
            <h2
              className="m-0 text-xl font-semibold tracking-[-0.025em] text-ink"
              id="profile-title"
            >
              {profile ? "Edit DNS profile" : "New DNS profile"}
            </h2>
            <p className="mt-[7px] text-[13px] text-muted">
              Keep a resolver configuration one click away.
            </p>
          </div>
          <button
            className="grid size-8 shrink-0 place-items-center rounded-lg text-[#9daebe] transition hover:bg-white/[0.07] hover:text-ink"
            aria-label="Close dialog"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>

        <form
          onSubmit={submit}
          className="grid gap-[17px] px-6 pb-[23px] pt-0.5"
        >
          <label className={labelClass}>
            <span>Profile name</span>
            <input
              className={fieldClass}
              autoFocus
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="e.g. Home — Cloudflare"
              maxLength={48}
              required
            />
          </label>

          <div className="grid grid-cols-2 gap-3 max-[520px]:grid-cols-1">
            <label className={labelClass}>
              <span>Primary DNS</span>
              <input
                className={fieldClass}
                value={primary}
                onChange={(event) => setPrimary(event.target.value)}
                placeholder="1.1.1.1"
                required
              />
            </label>
            <label className={labelClass}>
              <span>
                Secondary DNS{" "}
                <em className="ml-1 font-normal not-italic text-[#77899d]">
                  optional
                </em>
              </span>
              <input
                className={fieldClass}
                value={secondary}
                onChange={(event) => setSecondary(event.target.value)}
                placeholder="1.0.0.1"
              />
            </label>
          </div>

          <fieldset className="m-0 grid gap-[10px] border-0 p-0">
            <legend className="text-xs font-semibold text-[#b7c4d2]">
              Profile accent
            </legend>
            <div className="flex gap-[10px]">
              {accents.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-label={`${item} accent`}
                  aria-pressed={accent === item}
                  className={cx(
                    "size-[25px] rounded-full border-2 transition",
                    accentColors[item],
                    accent === item
                      ? "scale-110 border-[#e8edf5] ring-2 ring-[#8ba9c9]/30 ring-offset-2 ring-offset-[#151d28]"
                      : "border-transparent hover:scale-105",
                  )}
                  onClick={() => setAccent(item)}
                />
              ))}
            </div>
          </fieldset>

          {error && (
            <p className="-mt-[3px] text-xs text-rose-300" role="alert">
              {error}
            </p>
          )}
          <div className="mt-[5px] flex justify-end gap-2">
            <button
              type="button"
              className="inline-flex min-h-[37px] items-center justify-center rounded-[9px] bg-white/[0.06] px-[13px] text-[12.5px] font-semibold text-[#c4cfdb] transition hover:bg-white/[0.1]"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex min-h-[37px] items-center justify-center rounded-[9px] bg-[#8ba9c9] px-[13px] text-[12.5px] font-semibold text-[#101923] transition hover:bg-[#a1bad4] disabled:cursor-not-allowed disabled:opacity-50"
              disabled={saving}
            >
              {saving ? "Saving…" : "Save profile"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
