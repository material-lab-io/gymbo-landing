#!/usr/bin/env node

// gy-e9wa6 — surface a green public-site PR that is awaiting PM authorisation.
//
// A merge to main publishes getgymbo.com. An implementer must therefore leave
// the merge to the authoriser, but a PR with no visible pending state looks the
// same as an abandoned one. This watcher turns that waiting state into a
// durable label and, once a PR has waited past the threshold, into a RED RUN.
//
// WHY RED (pm 2026-09-25): the first version only added a label and posted a PR
// comment. No agent reads GitHub notifications, and the named authoriser does
// not, so an overdue request reached nobody (AC3 NEG: "reports on PRs only when
// someone opens the repo"). A red conclusion IS read: this workflow is on the
// async-watchdog allowlists (wf 364035591), which mails the watchdog seat on a
// red SCHEDULED run within one tick. The label and the comment stay as the
// human-facing record; they are no longer the only signal.
//
// WHAT A GREEN RUN MEANS, stated so it cannot be over-read: an EMPTY pending set
// proves the scheduler works, not that authorisation requests are being made.
// Measured 2026-09-25: 0 PRs ever carried the pending label except this
// watcher's own PR (#199). This script therefore prints, every run, how many
// open non-draft PRs are NOT on the label and are therefore invisible to it.

export const PENDING_LABEL = 'deploy-authorization-pending';
export const OVERDUE_LABEL = 'deploy-authorization-overdue';
// A control PR carries this label so that its (deliberate) overdue state still turns the run
// red, but does not @-mention the founder with a test comment. It suppresses ONLY the comment.
export const TEST_LABEL = 'deploy-authorization-test';
// gy-e9wa6.1 AC6: a PR with auto-merge ARMED merges itself the moment its checks pass, which is a production publish
// nobody authorised (#196 published that way after 4 days armed). CI cannot read bead comments, so a "recorded grant"
// has to be visible ON the PR: pm applies this label when granting. Anything armed without it turns the run RED.
export const GRANTED_LABEL = 'deploy-authorization-granted';
export const DEFAULT_THRESHOLD_MS = 60 * 60 * 1000;
export const THRESHOLD_MS = DEFAULT_THRESHOLD_MS;

// The threshold may be shortened ONLY on a manual dispatch, so a control can be run in
// minutes. A scheduled run always uses the real hour: the production watcher's clock is never
// faked, and an override set on a schedule is ignored AND said out loud.
export function resolveThreshold(env = {}) {
  const raw = env.DEPLOY_AUTH_THRESHOLD_MINUTES;
  if (raw === undefined || String(raw).trim() === '') return { thresholdMs: DEFAULT_THRESHOLD_MS, note: null };
  if (env.GITHUB_EVENT_NAME !== 'workflow_dispatch') {
    return { thresholdMs: DEFAULT_THRESHOLD_MS, note: `threshold override ${raw} IGNORED: it is honoured only on workflow_dispatch (event is ${env.GITHUB_EVENT_NAME || 'unknown'}); using the real ${DEFAULT_THRESHOLD_MS / 60000} min` };
  }
  const minutes = Number(raw);
  if (!Number.isFinite(minutes) || minutes <= 0) throw new Error(`DEPLOY_AUTH_THRESHOLD_MINUTES must be a positive number, got ${JSON.stringify(raw)}; refusing to fall back silently`);
  return { thresholdMs: minutes * 60000, note: `TEST-ONLY threshold ${minutes} min in force (workflow_dispatch); a scheduled run would use ${DEFAULT_THRESHOLD_MS / 60000} min` };
}

export function pendingSince(events) {
  const labels = events
    .filter((event) => event.event === 'labeled' && event.label?.name === PENDING_LABEL)
    .map((event) => Date.parse(event.created_at))
    .filter(Number.isFinite);
  return labels.length ? Math.max(...labels) : null;
}

// gy-j7mt9n (pm 5 Dec): a PR held on purpose carries hold:merge-until-<weekday>-<day>-<month> (e.g. sun-6-dec). It is listed as
// HELD, not red, through the end of that day in India (IST), and is overdue again from the next one. The label has no year:
// the year nearest to now is taken and the weekday must match it. Anything unreadable holds nothing, so it stays red.
export const HOLD_PREFIX = 'hold:merge-until-';
const WEEKDAYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const IST_MS = 330 * 60000;

export function holdEndsAt(label, now = Date.now()) {
  const m = /^hold:merge-until-([a-z]{3})-(\d{1,2})-([a-z]{3})$/.exec(label);
  if (!m) return null;
  const [weekday, day, month] = [WEEKDAYS.indexOf(m[1]), Number(m[2]), MONTHS.indexOf(m[3])];
  if (weekday < 0 || month < 0) return null;
  const year = new Date(now).getUTCFullYear();
  const [date] = [year - 1, year, year + 1].map((y) => Date.UTC(y, month, day)).sort((a, b) => Math.abs(a - now) - Math.abs(b - now));
  const d = new Date(date);
  if (d.getUTCDate() !== day || d.getUTCDay() !== weekday) return null;
  return date + 86400000 - IST_MS; // the first instant of the next day in India
}

// The hold label still in force on this issue, if any.
export const activeHold = (issue, now = Date.now()) =>
  (issue.labels ?? []).map((label) => label.name).find((name) => now < (holdEndsAt(name, now) ?? 0)) ?? null;

export function classifyPending(issue, events, now = Date.now(), thresholdMs = DEFAULT_THRESHOLD_MS) {
  const since = pendingSince(events);
  if (since === null) return { issue, state: 'could-not-look', since: null, ageMs: null };
  const ageMs = now - since;
  if (ageMs < thresholdMs) return { issue, state: 'waiting', since, ageMs };
  const hold = activeHold(issue, now);
  return hold ? { issue, state: 'held', since, ageMs, hold } : { issue, state: 'overdue', since, ageMs };
}

const minutes = (ms) => Math.floor(ms / 60000);

// What the run concludes. Pure, so the red/green rule is testable without GitHub.
//   overdue        -> RED (the signal an agent can read)
//   could-not-look -> RED (an absence we could not observe is not an absence)
//   held           -> green, listed with the hold label (gy-j7mt9n)
//   waiting/empty  -> green, with the empty set called out for what it proves
export function evaluate(rows, { thresholdMs = DEFAULT_THRESHOLD_MS } = {}) {
  const errors = [];
  const notes = [];
  const overdue = rows.filter((row) => row.state === 'overdue');
  const unknown = rows.filter((row) => row.state === 'could-not-look');
  if (overdue.length) {
    errors.push(`OVERDUE: ${overdue.map((row) => `#${row.issue.number} (${minutes(row.ageMs)} min)`).join(', ')} awaited deployment authorisation past the ${minutes(thresholdMs)} min threshold. Authorise and merge, name the performer, or close the PR; the run stays red until then (gy-e9wa6).`);
  }
  const held = rows.filter((row) => row.state === 'held');
  if (held.length) {
    notes.push(`HELD, not red: ${held.map((row) => `#${row.issue.number} (${row.hold})`).join(', ')}. Overdue again once the held day has passed (IST).`);
  }
  const unread = overdue.flatMap((row) => (row.issue.labels ?? []).filter((label) => label.name.startsWith(HOLD_PREFIX)).map((label) => `#${row.issue.number} ${label.name}`));
  if (unread.length) {
    notes.push(`Hold label(s) that hold nothing (date passed, or not readable as <weekday>-<day>-<month>): ${unread.join(', ')}.`);
  }
  if (unknown.length) {
    errors.push(`Could not determine when ${unknown.map((row) => `#${row.issue.number}`).join(', ')} entered the pending queue.`);
  }
  if (!rows.length) {
    notes.push(`EMPTY SET: 0 open PRs carry ${PENDING_LABEL}. This green proves the scheduler works, NOT that authorisation requests are being made (gy-e9wa6 AC1/AC5).`);
  }
  return { exitCode: errors.length ? 1 : 0, errors, notes };
}

// PRs this watcher CANNOT see: open, non-draft, and not on the pending label. It is informational
// (an open PR is often legitimately waiting on CI or review), but printing it every run keeps the
// label-gated (opt-in) nature of this watcher visible instead of silent.
export function describeUnlabelled(openPrs, now = Date.now()) {
  const unlabelled = openPrs.filter((pr) => !pr.draft && !(pr.labels ?? []).some((label) => label.name === PENDING_LABEL));
  if (!unlabelled.length) return null;
  const oldest = Math.max(...unlabelled.map((pr) => now - Date.parse(pr.created_at)));
  return `${unlabelled.length} open non-draft PR(s) are NOT on ${PENDING_LABEL} and are INVISIBLE to this watcher (opt-in by label): ${unlabelled.map((pr) => `#${pr.number}`).join(', ')}; oldest ${Math.floor(oldest / 86400000)} day(s). Whether each is waiting on CI, review or an authoriser is not something this run can tell.`;
}

export const shouldNotify = (issue, row) =>
  row.state === 'overdue' && !issue.labels.some((label) => label.name === OVERDUE_LABEL || label.name === TEST_LABEL);

// Pure. Open PRs to main with auto-merge armed and no grant label.
export function armedWithoutGrant(openPrs) {
  return openPrs.filter((pr) => pr.base?.ref === 'main' && pr.auto_merge && !(pr.labels ?? []).some((label) => label.name === GRANTED_LABEL));
}

// `request(url, options)` is injected so the whole run can be exercised without GitHub.
export async function run({ request, env, now = Date.now() }) {
  const repo = env.GITHUB_REPOSITORY;
  if (!repo) throw new Error('GITHUB_REPOSITORY is required.');
  const { thresholdMs, note } = resolveThreshold(env);
  const api = `https://api.github.com/repos/${repo}`;
  const issues = await request(`${api}/issues?state=open&labels=${encodeURIComponent(PENDING_LABEL)}&per_page=100`);
  const prs = issues.filter((issue) => issue.pull_request);
  const rows = [];
  const actions = [];
  const actionErrors = [];

  for (const issue of prs) {
    const events = await request(`${api}/issues/${issue.number}/events?per_page=100`);
    const row = classifyPending(issue, events, now, thresholdMs);
    rows.push(row);
    if (row.state !== 'overdue') continue;
    // The label and the comment are the HUMAN-facing record; the RED run is the signal an agent reads. A failure
    // in either must therefore never stop the evaluation below: on 2026-09-25 the very first real overdue PR
    // (control PR 227) made the label POST return 403 ('Resource not accessible by integration', the token had
    // issues:write but a PR needs pull-requests:write), which threw out of main() BEFORE evaluate(), so the run
    // went red for a reason that was not the one it exists to report. Each action is now attempted on its own,
    // its failure recorded and reported, and the OVERDUE error is emitted regardless.
    const attempt = async (name, doit) => {
      try { await doit(); actions.push(`${name}:${issue.number}`); }
      catch (error) { actionErrors.push(`could not ${name} #${issue.number}: ${error.message}`); }
    };
    if (!issue.labels.some((label) => label.name === OVERDUE_LABEL)) {
      await attempt('label', () => request(`${api}/issues/${issue.number}/labels`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ labels: [OVERDUE_LABEL] }),
      }));
    }
    if (shouldNotify(issue, row)) {
      await attempt('comment', () => request(`${api}/issues/${issue.number}/comments`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ body: `This public-site PR has awaited deployment authorisation for over one hour. The authoriser is pm (gymbo/gymbo-crew.pm); the alarm reaches them as a RED run through async-watchdog, not as a founder ping. Authorise and perform (or name the performer of) the merge. This is not a delegation of the merge.\n\nTracking: \`${PENDING_LABEL}\` → \`${OVERDUE_LABEL}\` (gy-e9wa6). This run is also RED until it is resolved.` }),
      }));
    }
  }

  const evaluation = evaluate(rows, { thresholdMs });
  // A failed label/comment is reported, and does not change the verdict: the run is already RED for OVERDUE.
  for (const message of actionErrors) evaluation.errors.push(message);
  if (actionErrors.length) evaluation.exitCode = 1;
  if (note) evaluation.notes.push(note);
  let unlabelledNote = null;
  try {
    const open = await request(`${api}/pulls?state=open&per_page=100`);
    unlabelledNote = describeUnlabelled(open, now);
    const armed = armedWithoutGrant(open);
    if (armed.length) {
      evaluation.errors.push(`AUTO-MERGE ARMED without a recorded grant: ${armed.map((pr) => `#${pr.number}`).join(', ')}. An armed PR publishes getgymbo.com the moment its checks pass. Disarm it, or have the authoriser grant it and add the ${GRANTED_LABEL} label (gy-e9wa6.1 AC6).`);
      evaluation.exitCode = 1;
    }
  } catch (error) {
    // the informational count must never turn a healthy run red, but it must not vanish quietly either
    // AC6 lives in this same read, so a failure here can hide an armed PR: that is red, not a footnote
    evaluation.errors.push(`could not list open PRs (unlabelled count and AC6 armed-auto-merge check both skipped): ${error.message}`);
    evaluation.exitCode = 1;
  }
  if (unlabelledNote) evaluation.notes.push(unlabelledNote);
  return { rows, evaluation, actions, thresholdMs };
}

const request = async (url, options = {}) => {
  const response = await fetch(url, {
    ...options,
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${process.env.GH_TOKEN}`,
      'X-GitHub-Api-Version': '2022-11-28',
      ...options.headers,
    },
  });
  if (!response.ok) throw new Error(`${options.method ?? 'GET'} ${url}: ${response.status} ${await response.text()}`);
  return response.status === 204 ? null : response.json();
};

const main = async () => {
  if (!process.env.GH_TOKEN) throw new Error('GITHUB_REPOSITORY and GH_TOKEN are required.');
  const { rows, evaluation, thresholdMs } = await run({ request, env: process.env });

  const summary = process.env.GITHUB_STEP_SUMMARY;
  if (summary) {
    const lines = ['## Deploy authorisation queue', '', '| PR | State | Waiting |', '| --- | --- | --- |'];
    for (const row of rows) {
      const waiting = row.ageMs === null ? 'unknown' : `${minutes(row.ageMs)} min`;
      lines.push(`| #${row.issue.number} | ${row.state} | ${waiting} |`);
    }
    if (!rows.length) lines.push('| — | empty | — |');
    lines.push('', `Threshold: ${minutes(thresholdMs)} min.`, ...evaluation.notes.map((n) => `- ${n}`), ...evaluation.errors.map((e) => `- **RED:** ${e}`));
    await (await import('node:fs/promises')).appendFile(summary, `${lines.join('\n')}\n`);
  }
  for (const n of evaluation.notes) console.log(`NOTE: ${n}`);
  for (const e of evaluation.errors) console.error(`::error::${e}`);
  if (evaluation.exitCode === 0) console.log(`OK: checked ${rows.length} pending public-site PR(s).`);
  process.exitCode = evaluation.exitCode;
};

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((error) => { console.error(`::error::${error.message}`); process.exit(1); });
}
