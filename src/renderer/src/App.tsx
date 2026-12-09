import { RefreshCw } from "lucide-react";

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

      <main className="min-h-screen mt-9">
        <DashboardHeader />

        <div className="grid min-h-[calc(100vh-54px)] grid-cols-[220px_minmax(0,1fr)] max-[900px]:grid-cols-[72px_minmax(0,1fr)]">
          <DashboardSidebar profileCount={dns.profiles.length} />

          <section className="mx-auto w-full max-w-[1050px] px-12 pb-20 pt-[54px] max-[900px]:px-7 max-[900px]:pt-[38px] max-[780px]:px-[22px] max-[780px]:pb-[50px] max-[780px]:pt-[30px]">
            {/* Overview */}

            <div
              className="mb-[34px] flex items-start justify-between gap-6"
              id="overview"
            >
              <div>
                <h1 className="m-0 text-[clamp(29px,3vw,39px)] font-semibold leading-[1.05] tracking-[-0.035em]">
                  Your DNS, under control.
                </h1>

                <p className="mt-3 max-w-[615px] text-[15px] leading-relaxed text-muted">
                  Apply trusted resolvers, test their response time, and restore
                  automatic DNS whenever you need.
                </p>
              </div>

              <button
                type="button"
                className="no-drag inline-flex min-h-[37px] items-center justify-center gap-2 rounded-[9px] bg-white/[0.05] px-[13px] text-[12.5px] font-semibold text-[#c4cbd9] transition hover:bg-white/[0.09] active:translate-y-px disabled:cursor-not-allowed disabled:opacity-50"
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
              onAdapterChange={dns.setAdapterIndex}
              onCopy={(value) => void dns.copyDns(value)}
              activeProfile={dns.activeProfile}
              onDisconnect={() => void dns.resetDns()}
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
