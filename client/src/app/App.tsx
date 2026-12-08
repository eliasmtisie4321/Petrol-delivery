import { ServiceStatus } from '../components/feedback/ServiceStatus';

/**
 * Phase 1 foundation shell. Customer, partner and admin screens (S1–S6, P1, A1, M1) are built
 * in their own phases; this page only proves the client, API and database are wired together.
 */
export function App() {
  return (
    <div className="min-h-dvh bg-white">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-[1200px] items-center px-4 py-4 md:px-8">
          <span className="text-xl font-bold tracking-tight text-secondary-900">HoodToHood</span>
        </div>
      </header>

      <main className="mx-auto max-w-[1200px] px-4 py-8 md:px-8">
        <h1 className="text-[26px] leading-8 font-bold md:text-[32px] md:leading-10">
          On-Demand Dispatch &amp; Mobile Fuel Delivery
        </h1>
        <p className="mt-2 max-w-prose text-on-surface-variant">
          Platform foundation is running. Customer ordering, partner dispatch and administration are
          being built phase by phase.
        </p>

        <div className="mt-6 max-w-md">
          <h2 className="mb-3 text-lg font-semibold">Service status</h2>
          <ServiceStatus />
        </div>
      </main>
    </div>
  );
}
