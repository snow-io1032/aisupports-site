# Magazine → Threads

This workflow targets only the verified Japanese calendar day's world article and
only @yukidaruman.ai. No Instagram publishing or account changes. It uses the
repository Actions secret THREADS_ACCESS_TOKEN. Never paste credentials into
source files, workflow inputs, logs, or issues.

## Initial check and activation
1. The push of the workflow runs in dry-run mode by default. Review Actions →
   AISupports magazine to Threads → run summary. Confirm production, account and text.
2. To publish the first real post, use Run workflow on main and enable the publish
   checkbox. Check the run summary for the actual Threads permalink.
3. For ongoing automatic posting, set repository Actions **variable** (not secret)
   THREADS_AUTO_PUBLISH to true once the initial post is verified. Without this
   variable, non-manual runs only preview. Remove it to pause publishing.

Magazine updates trigger the workflow; scheduled checks at 09:45, 12:15 and 18:15
JST cover deployment delay or events that do not trigger Actions. Each run checks
the exact article body, sources, listing and sitemap in production, plus the
Threads profile and existing posts. No previous-day catch-up is performed.

An attempt artifact is created before calling Meta. A failed or ambiguous
publication leaves the marker for seven days, so later runs will not blindly
repeat the request. Check the actual Threads profile before resolving an
ambiguous failure; only remove the attempt artifact if it is confirmed that no
post exists and no in-flight publication can complete.

All posts carry UTM source threads, medium social, campaign world_ai_cases.
Use GA4 Traffic acquisition to view session source/medium (threads / social).
GitHub Actions failures appear in the Actions UI; notification delivery depends
on the account's GitHub notification settings.

A long-lived Threads access token expires unless refreshed before expiry.
GitHub's built-in workflow token cannot write repository Actions secrets.
Automatic refresh that persists a potentially changed token requires a separate,
authorized secret-storage mechanism. Until configured, renew the token before
expiry and replace THREADS_ACCESS_TOKEN through the GitHub secret UI.
