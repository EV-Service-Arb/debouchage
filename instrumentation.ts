/**
 * Runs once when the server starts. A missing prod setting, a lead store that
 * cannot open, or SMTP with no sender fails startup — every request, `/health`
 * included, answers 500 and the pod never turns ready — instead of the first
 * customer's submission. The lead webhook is started here, so what a previous
 * process queued goes without waiting for the next lead, behind the brand's
 * name (`brand.declared@1`), which the panel's texts to a customer name it by.
 */
export async function register(): Promise<void> {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  const { serverEnv, notifier, webhook } = await import("@/shared/config/env");
  const { checkLeadStore } = await import("@/shared/lib/sites-tools/server");
  notifier();
  await checkLeadStore(serverEnv());
  webhook()?.declareBrand();
  webhook()?.start();
}
