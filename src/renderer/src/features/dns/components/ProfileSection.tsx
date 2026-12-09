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
      <div className="mb-[15px] flex items-end justify-between gap-6 max-[780px]:items-start">
        <div>
          <h2
            id="profiles-title"
            className="m-0 text-[21px] font-semibold tracking-[-0.025em]"
          >
            DNS profiles
          </h2>

          <p className="mt-2 text-[13px] text-muted">
            Test a resolver before you switch. Applying changes requires Windows
            approval.
          </p>
        </div>

        <button
          type="button"
          className="inline-flex min-h-[37px] items-center justify-center gap-2 rounded-[9px] bg-[#8ba9c9] px-[13px] text-[12.5px] font-semibold text-[#101923] shadow-[0_7px_20px_#8ba9c91c] transition hover:bg-[#a1bad4] active:translate-y-px"
          onClick={onCreate}
        >
          <Plus size={17} />
          New profile
        </button>
      </div>

      <div className="grid">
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
          <div className="rounded-xl border border-dashed border-line px-6 py-10 text-center">
            <p className="text-sm font-medium text-ink">No DNS profiles yet</p>

            <p className="mt-2 text-xs text-muted">
              Create a profile to get started.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
