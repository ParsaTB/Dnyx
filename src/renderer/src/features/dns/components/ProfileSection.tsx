import { Plus } from "lucide-react";

import { DnsCheck, DnsProfile } from "../../../../../shared/types";
import { ProfileCard } from "./ProfileCard";

type ProfilesSectionProps = {
  profiles: DnsProfile[];
  checks: Record<string, DnsCheck>;
  activeProfileId: string | null;
  testing: string | null;
  applying: boolean;
  onTest: (profile: DnsProfile) => void;
  onApply: (profile: DnsProfile) => void;
  onEdit: (profile: DnsProfile) => void;
  onDelete: (profile: DnsProfile) => void;
  onCreate: () => void;
};

export function ProfilesSection({
  profiles,
  checks,
  testing,
  activeProfileId,
  applying,
  onTest,
  onApply,
  onEdit,
  onDelete,
  onCreate,
}: ProfilesSectionProps) {
  return (
    <section className="mt-12" id="profiles" aria-labelledby="profiles-title">
      <div className="mb-5 flex items-end justify-between gap-6 max-[780px]:items-start">
        <div>
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-sky-200/80">
            Resolver library
          </p>
          <h2
            id="profiles-title"
            className="m-0 text-[22px] font-semibold tracking-[-0.03em] text-white"
          >
            DNS profiles
          </h2>

          <p className="mt-2 text-[13px] leading-5 text-muted">
            Test a resolver before you switch. Applying changes requires Windows
            approval.
          </p>
        </div>

        <button
          type="button"
          className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-400 px-3.5 text-[12.5px] font-semibold text-[#052e2b] shadow-[0_10px_24px_#34d3992b] transition duration-200 hover:bg-emerald-300 active:scale-[0.98]"
          onClick={onCreate}
        >
          <Plus size={17} />
          New profile
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0d1727]/75 shadow-[0_18px_46px_#02061726]">
        {profiles.map((profile) => (
          <ProfileCard
            key={profile.id}
            profile={profile}
            check={checks[profile.id]}
            active={activeProfileId === profile.id}
            busy={testing === profile.id || applying}
            onCheck={() => onTest(profile)}
            onApply={() => onApply(profile)}
            onEdit={() => onEdit(profile)}
            onDelete={() => onDelete(profile)}
          />
        ))}

        {profiles.length === 0 && (
          <div className="px-6 py-12 text-center">
            <p className="text-sm font-semibold text-ink">No DNS profiles yet</p>

            <p className="mt-2 text-xs text-muted">
              Create a profile to get started.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
