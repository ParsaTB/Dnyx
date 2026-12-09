import { RefreshCw, Wifi } from "lucide-react";

import { TitleBar } from "./components/layout/TitleBar";

import { useDnsDashboard } from "./features/dns/hooks/useDnsDashboard";

import { ProfileDialog } from "./features/dns/components/ProfileDialog";
import DashboardHeader from "./features/dns/components/layout/DashboardHeader";
import DashboardSidebar from "./features/dns/components/layout/DashboardSidebar";
import NoticeBanner from "./features/dns/components/layout/NoticeBanner";
import ConnectionPanel from "./features/dns/components/ConnectionPanel";
import { ProfilesSection } from "./features/dns/components/ProfileSection";

export function App() {
  const dns = useDnsDashboard();

  return (
    <>
      <TitleBar />

      <main className="mt-9 min-h-screen">
        <DashboardHeader />

        <div className="grid min-h-[calc(100vh-54px)] grid-cols-[244px_minmax(0,1fr)] max-[900px]:grid-cols-[78px_minmax(0,1fr)]">
          <DashboardSidebar profileCount={dns.profiles.length} />

          <section className="mx-auto w-full max-w-[1180px] px-12 pb-20 pt-12 max-[900px]:px-7 max-[900px]:pt-9 max-[780px]:px-5 max-[780px]:pb-12 max-[780px]:pt-7">
            {/* Overview */}
            <div
              className="mb-9 flex items-start justify-between gap-6"
              id="overview"
            >
              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-sky-300/15 bg-sky-300/[0.06] px-2.5 py-1 text-[11px] font-medium text-sky-100">
                  <Wifi size={13} aria-hidden="true" />
                  Network control center
                </div>
                <h1 className="m-0 text-[clamp(30px,3vw,42px)] font-semibold leading-[1.04] tracking-[-0.045em] text-white">
                  DNS that stays under your control.
                </h1>

                <p className="mt-3 max-w-[610px] text-[15px] leading-7 text-muted">
                  Apply trusted resolvers, check response time, and restore
                  automatic DNS without leaving your desktop.
                </p>
              </div>

              <button
                type="button"
                className="no-drag inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-white/[0.09] bg-white/[0.05] px-3.5 text-[12.5px] font-semibold text-[#d5deea] shadow-[0_8px_20px_#0206171a] transition duration-200 hover:border-sky-200/20 hover:bg-white/[0.09] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
                onClick={() => void dns.load()}
                disabled={dns.loading}
              >
                <RefreshCw
                  size={16}
                  className={dns.loading ? "animate-spin" : ""}
                />
                Refresh
              </button>
            </div>

            {/* Notifications */}

            {dns.notice && (
              <NoticeBanner
                notice={dns.notice}
                onDismiss={() => dns.setNotice(null)}
              />
            )}

            {/* Current connection */}

            <ConnectionPanel
              adapters={dns.adapters}
              selectedAdapter={dns.selectedAdapter}
              adapterIndex={dns.adapterIndex}
              currentDns={dns.currentDns}
              applying={dns.applying}
              onAdapterChange={async (newIndex) => {
                if (dns.activeProfile?.id) {
                  await dns.resetDns();
                }

                dns.setAdapterIndex(newIndex);
              }}
              onCopy={(value) => dns.copyDns(value)}
              activeProfile={dns.activeProfile}
              onDisconnect={() => dns.resetDns()}
            />

            {/* DNS profiles */}

            <ProfilesSection
              profiles={dns.profiles}
              checks={dns.checks}
              activeProfileId={dns.activeProfile?.id ?? null}
              testing={dns.testing}
              applying={dns.applying}
              onTest={(profile) => void dns.testProfile(profile)}
              onApply={(profile) => void dns.applyProfile(profile)}
              onEdit={dns.setEditing}
              onDelete={(profile) => void dns.deleteProfile(profile)}
              onCreate={() => dns.setEditing(null)}
            />
          </section>
        </div>

        {/* Profile dialog */}

        {dns.editing !== undefined && (
          <ProfileDialog
            profile={dns.editing ?? undefined}
            onClose={() => dns.setEditing(undefined)}
            onSave={dns.saveProfile}
          />
        )}
      </main>
    </>
  );
}
