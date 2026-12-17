# Changelog

User-visible changes to Switchboard, written for people running the app.
Internal refactors, test changes, and dependency bumps are intentionally
omitted — those live in the development repo's changelog.

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/);
Switchboard uses [SemVer](https://semver.org/). `1.0.0` is the first stable
release; the `1.0.0-beta.<n>` entries below it are the pre-stable line.

## [Unreleased]

## [2.1.0] - 2026-12-17

### Added

- **Manage local PostgreSQL.** Set up PostgreSQL 15 through 19 for disposable
  tests, persistent project data, or paired recovery drills. Bring compatible
  databases under Switchboard controls and review runtime updates or restores.
- **Connect Docker projects.** Set up Docker Desktop from Services, then connect
  a local Docker Compose or Supabase project to start it, stop it, and view its
  logs. Try either workflow with a built-in sample.
- **Diagnose a running process.** Open **Diagnose process** from Observer or
  service Resources to see its current state and which service may own it.

### Changed

- **Find projects and review stack changes.** Search brings matching projects
  forward. Stack status shows when a different stack is active and shared
  services are already running. Switch reviews explain what happens to each
  service.
- **Set up MCP for more clients.** Connect GitHub Copilot and local Codex
  sessions in ChatGPT desktop. Updated guidance covers more clients and helps
  clean up retired Switchboard registrations.

### Fixed

- **Keep context while data refreshes.** Ports, Activity, and Numerics show
  available information while loading and keep the last usable results if a
  refresh fails. Startup, backup review, and license checks show progress or
  recovery options where needed.

## [2.0.0] - 2026-12-10

Switchboard 2.0 requires a Mac with Apple silicon and macOS 27 or later.
To upgrade in the app, install Switchboard 1.34.0 first, then choose
**Check now** in **Settings → Updates**. Intel Macs and Macs running earlier
versions of macOS can continue to use Switchboard 1.34.0.

### Added

- **Set up stacks from a project folder.** Review suggested Local Dev and
  Local Prod stacks, their commands, and the services they share before
  saving. Review multiple workspace packages together or use an authorized
  MCP client to review the same setup.
- **Fix startup blockers from the stack.** See missing commands, runtime
  mismatches, and occupied ports before starting or switching. Open the
  affected service, command, or port directly from the blocker. Relink a
  supported project if its folder moves.
- **See what stayed running after Stop.** Open the stack’s Stop details to
  inspect remaining processes and occupied ports, and see which shared
  services were kept running.

### Changed

- **Start in Projects.** Search and filter your projects and stacks, pin
  stacks to the menu bar, and see progress and recent outcomes from Projects,
  Saved Stacks, and the menu bar.
- **Keep logs and operations in view.** Open Stream or a stack operation in
  a separate window while you work in Projects.

### Fixed

- **Keep unrelated stacks intact during setup.** Adding a project preserves
  other saved stacks even when one has a missing Start or Stop command.

## [1.34.0] - 2026-12-10

Switchboard 1.34.0 is the final universal release. It supports Intel and
Apple silicon Macs running macOS 12 or later.

### Added

- **Prepare for Switchboard 2.0.** On Apple silicon with macOS 27 or later,
  Switchboard can offer the upgrade when it becomes available. You choose
  when to install it.
- **Manage recurring approvals.** Review pending actions from Home or the
  menu bar. Give verified MCP clients ongoing permission for specific actions
  and review or revoke those permissions in MCP Access.
- **Bring your setup with you.** Preview a YAML import or restore a local
  backup during first-run setup. Preview changes before applying a monitoring
  profile.

### Changed

- **A refreshed look.** Cobalt themes update the light and dark appearance.
  Home puts running services and items that need attention up front. The
  menu bar groups services by project and shows verified running times.

### Fixed

- **Recover after an interrupted configuration change.** Switchboard restores
  the previous saved configuration on restart.
- **Keep service details useful during a failed refresh.** See the last known
  status and when it was checked.

## [1.33.0] - 2026-12-04

### Added

- **Review service and stack actions in one place.** See what will stop, what
  will stay running, and what needs approval. Supported MCP clients can resume
  the same request after approval.
- **Set a timeout for each Uptime monitor.** Give slower endpoints more time
  to respond, or leave the field blank to use the default.

### Changed

- **Switch stacks from the menu bar.** Available switches are grouped under
  the active stack. Open a stack's details from its name and see how long
  services have been running when Switchboard can verify their start times.
- **Find recent failures in System Logs.** Mac crashes, Simulator crashes,
  diagnostics, and macOS memory reports appear separately. Open the log file
  containing the latest error in the 24-hour view.
- **Manage supported background services at login separately.** Starting,
  stopping, or restarting these services preserves their login setting.

### Fixed

- **Stack shutdown stays visible.** Reopening the app or menu bar shows
  pending shutdowns while Switchboard verifies the result. Shared dependencies
  stay running while other services need them.
- **Import previews match the applied changes.** See removals and stack
  membership changes before importing. A port suggestion failure no longer
  blocks an otherwise valid import.

## [1.32.0] - 2026-11-15

### Added

- **Reviewed service and stack rebuilds.** See which services will change,
  which shared dependencies will stay running, and what could block the
  rebuild. Follow progress and see where it stopped if a step fails. You can
  reopen the operation record after a disconnect or app restart. Supported
  MCP clients can review and follow the same operations.
- **Search and filter saved stacks.** Find stacks by name, service, or linked
  group. Filter by status or sort by name, recent use, or which stacks need
  attention.

### Changed

- **Faster stack controls.** Linked modes appear together in the menu bar.
  Switching opens the desktop review when needed. Stack cards keep actions
  visible and group launch links by service.
- **Clearer MCP access and activity.** See which methods your profile
  exposes, what contributes to its estimated context cost, and how many
  helpers are eligible for disconnection. Expand groups of repeated
  successful runs to see each run.
- **Clearer monitoring.** Numerics shows reading freshness and neutral
  trends against the previous valid sample. Uptime separates the latest
  result from the 24-hour check pass rate and shows the last recorded
  failure and gaps in coverage.
- **Simpler purchase and recovery.** Compare Free, Lifetime, and Pro on the
  website. Open the right account page to buy Lifetime, recover a key, or
  manage your Macs. If guest contact verification fails, the form keeps
  your message and offers another way to get help.

### Fixed

- **Status remains useful during a refresh.** If a status check is busy,
  Switchboard can show the last matching sample with its original age.
- **Missing measurements no longer hide AI runtimes.** Switchboard keeps
  the last successful inventory visible if a refresh fails.

## [1.31.0] - 2026-11-13

Switchboard 1.31.0 makes local monitoring easier to trust, brings hosted
check results into Uptime, and can send alerts to a webhook you run.

### Added

- **Hosted checks in Uptime.** Connect a read-only HTTPS JSON provider, or use
  a cron-job.org or Healthchecks.io preset. See coverage and the age of each
  result. Configure alerts with the provider to receive them while your Mac
  is off.
- **Signed webhook alerts.** Send Uptime and Numerics incident and recovery
  alerts to your own HTTPS endpoint. Send a test and see whether the endpoint
  accepted it. [Receiver example and setup guide](https://github.com/azzuwayed/switchboard-website/tree/main/examples/monitoring-webhook)
- **Project monitoring setup.** Preview and apply monitoring templates from
  Workspaces or through MCP while preserving existing check history.
- **More ways to configure checks.** Uptime can check values and freshness in
  JSON responses. Numerics can share one source across cards and alert when
  source data is stale. Pin a Numerics dashboard to keep it polling in the
  background.

### Fixed

- **Clearer monitoring status.** Confirmed incidents survive app restarts,
  Uptime marks gaps in observation, and Numerics distinguishes stale readings,
  missing data, and source errors. A test alert shows whether macOS accepted
  it and whether you clicked it.
- **Start stays primary for stacks with only shared services running.**
  A stack whose shared dependencies are already up still shows **Start stack**
  as its main action.

## [1.30.0] - 2026-11-05

Switchboard 1.30.0 protects unsaved edits, adds reviewed bulk actions, makes
Home and Ports easier to read, and simplifies how usage data is handled.

### Added

- **Unsaved changes are protected** — closing a service or stack editor with
  unsaved changes, or quitting the app, asks first.
- **Reviewed bulk actions** — starting or stopping several services shows the
  plan first, including shared dependencies, then reports progress one step
  at a time.
- **Undo and restore dismissals** — a dismissed finding can be undone right
  away or restored later from its history.
- **What changed since your last review** — Home shows what is new since you
  last reviewed it.
- **Find runtimes from the command palette** — search for a known runtime
  and jump straight to it.

### Changed

- **Calmer attention** — Home, Checkup and Observer agree on what is a real
  problem. Newly discovered services go to a neutral review list instead of
  being flagged as problems.
- **Clearer Services and Ports** — Services has a pinned tab row and a compact
  summary, Ports shares the guided health-check chooser with Add Service and
  opens details in a side panel, and status no longer relies on color alone.
- **Simpler usage data** — Switchboard sends limited usage data once a day,
  and update checks are no longer counted. It never includes your files,
  services or commands. The usage statistics switch is removed; About and
  Settings → Privacy link to the
  [privacy statement](https://switchboard.azzuwayed.com/privacy.html).
- **New loading indicator** across the app.

### Fixed

- **Hub sessions stay signed in** — a temporary Hub error or rate limit no
  longer signs you out.
- **Status stays current** — a slow status read can no longer replace newer
  information.
- **Checkup polish** — page titles, button labels and text contrast are
  corrected.

## [1.29.0] - 2026-11-01

Switchboard 1.29.0 adds a Checkup page and Home suggestions that explain
common Mac problems, a stack launcher in the menu bar, and a more secure
Hub sign-in.

### Added

- **Checkup page** — one place that groups everything Switchboard noticed
  into services, commands, crashes, processes, AI agents and configuration,
  with a clear status for each area and a "Not checked" state when an area
  was skipped.
- **Suggestions that explain the fix** — Home points out repeated crashes,
  services running under an outdated Node or Homebrew version, logs written
  to temporary folders, services that keep going down, forgotten processes,
  and services whose project folder no longer exists, each with one next step.
- **Stack launcher in the menu bar** — left-click the menu-bar icon to stop
  active stacks or start and switch recently used ones. The icon shows a dot
  when something needs your attention.
- **Link Docker Compose containers to services** — a container that clearly
  belongs to one of your services offers to link to it.

### Changed

- **One attention list everywhere** — Home, the menu bar and AI clients show
  the same issues. Approvals has its own sidebar entry, and snoozed Observer
  findings move to a Snoozed view you can undo.
- **Smoother windows** — file, process and configuration work no longer
  blocks the app window.

### Fixed

- **The service editor keeps your edits** — settings you added by hand to a
  service's health or log configuration, including health checks of a type
  the editor doesn't know, are no longer lost on save.
- **Crash alerts arrive once** — the same crash report no longer alerts
  repeatedly, memory-pressure reports don't alert, and iOS Simulator crashes
  are labeled instead of alerting.
- **Accurate ports and logs** — local addresses such as `[::1]` and `0.0.0.0`
  match their ports, large Docker and Homebrew setups no longer show Unknown
  status, error counts ignore lines like "0 failed", and System Logs no longer
  lists the same file twice.
- **Backups keep the snapshots you labeled.**
- **Views stay current** — stack cards, service details, ports and resources
  follow live state, names link to their service or port, errors can be
  copied with a Retry, and stopping a process or signing out asks first.

### Security

- **More secure Hub sign-in** — signing in uses restricted, app-specific Hub
  sessions that can't access the rest of your account. You will need to sign
  in again once after updating; manual licenses and guest use are unaffected.

## [1.28.0] - 2026-10-27

Switchboard 1.28.0 gives AI clients more focused service checks, makes partial
service outcomes clearer, and fixes Add Service editor and import flows.

### Added

- **Check one service without waiting for a full refresh** — AI clients can
  read the latest collected status or request a fresh check of one service,
  with clear information about when it was collected and whether an action
  reached readiness.
- **Adopt discoveries as monitors** — keep a discovered service visible from
  an issue without adding start or stop controls. Memory findings now account
  for known runtime limits and pressure on your Mac, and loaded but idle
  background jobs have a distinct status.

### Changed

- **AI workflows spend less time polling** — clients can wait for tracked
  actions and fixes to change, inspect concise repair previews, and get
  starting guidance that matches their available tools and access.

### Fixed

- **Partial service outcomes stay visible** — configured partial starts are
  accepted only after a fresh health check confirms the service is running.
  Stacks retain their warnings, and disabled services awaiting a reboot show
  the reboot requirement without repeatedly attempting to stop them. Controls
  return when fresh status confirms recovery.
- **Add Service keeps the next step open** — custom services, presets, and
  listening-port review open their editor correctly, and YAML import keeps
  its preview available through completion. Saving preserves the destination
  screen and service health settings.
- **Views stay current and responsive** — service and stack views reflect
  configuration changes made by AI clients, leaving Docs stays responsive,
  and listeners already owned by a managed service avoid false port-conflict
  findings.
- **Sign-in recovery gives clearer next steps** — expired sessions are
  distinguished from temporary connection or secure-storage problems, while
  recoverable sign-in state is preserved.

### Security

- **Stronger handling of untrusted content** — updated validation and diagram
  sanitization protect against malformed input and excessive memory use.

## [1.27.0] - 2026-10-22

Switchboard 1.27.0 brings issues into one consistent view, helps AI clients
preview fixes and follow their outcomes, and keeps service health and update
checks current.

### Added

- **One view of what needs attention** — Command Center, Services, Observer,
  and the tray share issue classifications and counts. Service health,
  discoveries, approvals, and configuration problems appear together, with
  actionable issues separated from information, deferred work, and choices
  that need your preference. AI clients with MCP access can inspect the same
  issues, preview concrete fixes, and follow each step's outcome.
- **Tell Switchboard when a service should run** — choose Run when needed or
  Expected to stay running in Service Detail or the service editor. Deliberate
  stops are remembered across app restarts, so an intentionally stopped
  service is not treated as an outage.

### Changed

- **AI clients get clearer starting guidance** — assistants receive concise
  setup guidance and workflows that match their current access. They can find
  relevant capabilities more easily, request a fresh discovery scan, and see
  whether the information they receive is current or incomplete.

### Fixed

- **AI connections recover across Switchboard restarts** — current helper
  sessions keep their connection to the AI client and refresh available tools
  when Switchboard returns. Tracked service actions retain their outcomes
  across interrupted calls, including whether the service became ready, so an
  assistant can check what happened before retrying. Restart existing AI
  sessions after updating to use the current helper.
- **Recovered services stop looking broken** — findings clear after reliable
  refreshes, and recovered action failures leave the attention list while
  remaining in Activity history. Managed Docker containers are recognized as
  part of their configured service, and inactive linked stacks no longer show
  a port conflict when the active alternative owns the port. Manual discovery
  refresh works even when automatic discovery is off.
- **Update checks start promptly and recover from failures** — automatic
  checks begin when Switchboard is ready, retry after failures, and refresh
  overdue results when you reopen or return to the app. Manual and automatic
  checks share a request already in progress.
- **Settings sections line up consistently** — sidebar and compact-picker
  navigation reach the same top position, including the final section, and
  keep the selected section in sync as you scroll or resize the window.

## [1.26.0] - 2026-10-21

Switchboard 1.26.0 improves menu-bar controls and AI-client setup, restores
Claude Code tools and macOS 27 tray clicks, and removes Lifetime update and
support end dates.

### Added

- **Set up Antigravity** — Switchboard detects the Antigravity app and CLI,
  installs its MCP connection, and provides a manual setup snippet. Update all
  and Remove handle every existing configuration location, so an older
  connection is not left behind.
- **More useful controls in the native tray menu** — right-click the menu-bar
  icon for Quick Access to services that need attention and those already
  running. Your monitored-service selection can include stopped services too.
  View All Services shows the total configured count and opens the full list,
  including missing services. Service submenus offer approved Start actions
  for stopped services and Stop/Restart for running or degraded services, and
  Settings is available directly from the menu.

### Changed

- **Lifetime updates and support have no end date** — Lifetime licenses now
  include ongoing updates and support without an expiry date.
- **Devin Desktop is recognized** — MCP setup detects the renamed Windsurf app
  and its commands while continuing to recognize existing Windsurf installs.
- **Support comes before Updates in Settings** — the navigation and page
  sections now use the same order.

### Fixed

- **Claude Code loads Switchboard tools again** — a successful connection no
  longer leaves Claude Code without the Switchboard tools it needs.
- **Tray clicks work on macOS 27** — left-click opens the command center
  again, while right-click keeps the native menu.

### Security

- **TLS certificate validation** — secure connections and update downloads
  now reject affected distrusted certificate chains.

## [1.25.0] - 2026-10-18

Switchboard 1.25.0 adds linked stacks that switch safely between run modes,
keeps Switchboard responsive when many AI agents are connected, and makes AI
answers and command checks clearer and stricter.

### Added

- **Link stacks that can't run together** — give alternative stacks the same
  Exclusive group, such as a live-reloading dev server and a production build
  on one port, and Switchboard treats them as one choice. Services listed in
  both stacks are shared and keep running. A stack that would clash reads
  Blocked with the reason, and Switch to … stops the running mode's own
  services, starts the other, and waits until it is ready. A shared service
  such as a scheduler can pause during the switch, and Switchboard never stops
  a process it didn't start.
- **Stays responsive with many AI agents connected, and tells you when it
  can't** — each AI session now takes far less of Switchboard's capacity, so a
  pile of idle Codex or Claude sessions can no longer leave every AI client
  without Switchboard tools. If Switchboard ever does fill up, the MCP page
  shows an amber At capacity status beside its title, and AI clients are told
  how to free room.
- **Disconnect only Switchboard's helpers** — Agent sessions on the MCP page
  now recognize shared AI app hosts such as the Codex app and Claude desktop,
  show how many Switchboard helpers each group holds, and list the biggest
  holders first. Disconnect Switchboard helpers frees room without quitting
  the AI app or touching other MCP servers (under a shared host, only
  long-running helpers are taken). Stop session stays for apps that run one
  conversation per process, and now says it ends that conversation.
- **Linked stacks guard every way to start** — Start and Restart in Services,
  the tray, custom actions, and AI requests all respect linked stacks, with
  the reason shown beside the disabled control. A failed switch names the
  failing service, shows what was left running, and offers Retry switch or
  Switch back to …. When two stacks run different services on one port, the
  Stacks view offers Link as …. Groups, shared services, and pause settings
  travel with exported and imported config, and the import preview shows them.
- **Spot sessions on the fallback bridge** — an AI helper that started while
  Switchboard was closed or relaunching is labelled Compatibility fallback,
  with a hint to restart that agent session. The MCP setup panel counts these
  sessions without treating them as out of date.

### Changed

- **AI clients get readable failures and compact answers** — when a tool runs
  but fails (a stack conflict, a disabled tool, an unknown id), the assistant
  now receives the reason and a hint it can act on instead of a bare protocol
  error. Results are more compact, and long lists such as detected services,
  docs, and Observer findings arrive in pages, so responses stay within AI
  clients' size limits.
- **AI clients are told what blocks a tool** — recommendations in the guard
  report and briefing that name a tool the client can't call now say why and
  how to unlock it, and "why isn't this available?" answers list the first
  blocker and every step to clear it (profile, Custom method, Tool switch,
  dependency, or access). The reasons given are now accurate, and Switchboard's
  guidance names only tools the client can actually call.
- **Background view refreshes lighter** — macOS's slow background-item listing
  is shared between refreshes and AI requests instead of re-run every time, so
  macOS permission and ownership details can be up to two minutes old (they
  are re-read on every refresh for a while after you open Login Items settings
  from Switchboard). Runtime and startup state stay live, and Switchboard
  waits longer for macOS before falling back to a reduced view.
- **Update progress shows only real progress** — the bar appears only while a
  download has a known size. Checking, installing, and downloads of unknown
  size are shown by the status icon instead of a placeholder bar.

### Fixed

- **AI clients no longer stay at zero tools** — a client whose tool list failed
  to load, or that missed a change notice, is now told to refresh once the
  list can be read again, and a failed notice is retried instead of counted as
  delivered.
- **AI reads of services and prompts work** — reading a single service from an
  AI client used to fail with a misleading access error; services, docs, and
  stacks can now be read one at a time and are discoverable by clients that
  browse resources. Prompts render completely: a missing required detail is
  reported with a clear message instead of leaving placeholder text behind,
  and optional details use defaults.
- **Incident snoozes read clearly in Activity** — entries now show Incident
  snoozed and Incident unsnoozed (Arabic included) instead of a raw label.
- **Retitled processes show their real names** — servers that rename
  themselves, such as Next.js dev servers, no longer appear in Observer and
  briefings under a fragment like "(v16".
- **Observer and Ports see every running process** — on a Mac running many
  processes, the process list was cut off, so recently started dev servers
  could be missing from Observer findings and Ports names. The whole list is
  now read.
- **Switching back after a failed switch shows its progress** — recovering from
  a failed stack switch no longer leaves the stacks looking idle while the
  switch back is running.
- **Docs search stays steady** — the list no longer flashes "No docs match"
  while a search is still running; it keeps its contents until results arrive.
- **Quieter diagnostics** — AI sessions that close before they finish
  connecting no longer fill the log with warnings that could push out useful
  entries.
- **AI service edits are validated** — a service's health and log settings sent
  by an AI client are checked against the documented options, and unknown
  types are rejected instead of saved.

### Security

- **Stricter command checks** — commands started through everyday launch
  helpers are now judged as the program they actually run, so a command that
  is refused or rated risky when run directly is treated the same way behind a
  helper. A saved service that starts a shell this way may now be refused;
  point its command at the program itself.
- **AI changes are attributed to the AI** — dismissing, snoozing, or
  unsnoozing Observer findings through an AI client now shows the AI badge and
  the client's name in Activity instead of looking like your own action, and
  the name always comes from the connected AI app, never from the assistant's
  own requests.

## [1.24.0] - 2026-10-12

Switchboard 1.24.0 shows what macOS runs in the background, calls out
services that no longer exist, and makes updates verified and upfront about
password prompts.

### Added

- **See what macOS runs in the background** — Services adds a Background view
  of third-party LaunchAgents, LaunchDaemons, and login items, showing each
  one's permission, startup setting, and running state. It is part of the free
  Observer tool: turn Observer on in Tools to see it.
- **Missing services are called out** — a service whose Docker container,
  Homebrew formula, or launchd job no longer exists now reads Missing instead
  of Stopped, with a Missing filter and a Remove service action. Quitting
  Docker Desktop never marks a service Missing.
- **Background items you can act on** — an item that reliably matches one of
  your services shows that service's controls in the list; others offer
  Review & add or Manage in macOS. Items group by developer, and AI agents can
  read the same inventory.
- **LaunchAgent controls that stick** — Start, Stop, and Restart on a
  LaunchAgent added from discovery now also set whether it runs at your next
  login, so a stopped agent stays stopped after you log back in. Switchboard's
  own login item stays with the Launch at login setting.
- **Starting and Warming up** — services show Starting while a start or
  restart command runs, then Warming up until their configured readiness check
  passes, across the app, tray, stacks, and AI actions. Resource monitoring
  and alerts stay active meanwhile.
- **One-click update for older AI client setups** — the MCP page spots client
  configurations that still use the legacy compatibility command or point at a
  moved copy of Switchboard, and Update all switches them to the bundled
  helper. Your other servers and settings are kept, with a backup beside each
  changed file. VS Code Insiders is now supported, and VS Code profiles are
  recognized.

### Changed

- **Updates tell you before macOS asks for a password** — when installing will
  bring up the macOS administrator prompt (for example, because another
  account installed Switchboard), the update card says so, the button reads
  Install & restart…, and automatic installs wait for you. Switchboard itself
  never asks for the password. A cancelled prompt explains what happened and
  offers Download instead, a copy running from a disk image or temporary
  location offers Download new version, and Settings → Updates shows how
  updates install on this Mac.
- **Sign in in your language, or with another account** — azzuwayed.com
  sign-in now opens in the app's language, and License & Access adds Use
  another account instead of silently reusing the last one.
- **Clearer stack controls** — saved stacks show member names, links to their
  apps, and only the actions that fit their current state. Starting a stack
  leaves members that are already running alone, stopping shows progress and
  continues past a member that fails, and a failed member offers Retry
  startup, Retry stop, or View service with the failure details.
- **On-demand launchd jobs read as running** — a loaded LaunchAgent that is
  idle between scheduled or on-demand runs now shows Running instead of
  Stopped; one that crashed, or should stay resident but isn't, still shows
  Stopped.
- **AI clients learn why tools are locked** — while MCP access is locked,
  connected AI clients are told why their tool list is empty.
- **Focus outlines for the keyboard only** — clicking with the mouse no longer
  leaves focus rings on menus, dialogs, and hover actions, while keyboard
  navigation gets a consistent outline everywhere.

### Fixed

- **Startup checks no longer count as failures** — services that were already
  stopped when Switchboard launched are no longer marked Failed in Activity or
  reported to AI clients as recent failures. Existing history is kept and now
  reads correctly.
- **Services and Ports agree about ports** — a port held by a process that
  doesn't speak HTTP now reads "Endpoint did not respond" instead of claiming
  nothing is listening.
- **Less repetition across Home and Observer** — identical idle agent sessions
  merge into one row, rows you can't open no longer look clickable, findings
  outside a developer group sit under their own heading, one developer no
  longer appears under several names, and the port details drawer states each
  fact once.
- **Stack cards no longer get stuck** — a stack started or stopped while you
  were on another screen no longer leaves its card busy, and its controls
  return only after member statuses refresh.
- **Arabic reads correctly in technical lines** — check results and other
  technical details on service cards no longer show Arabic as disconnected
  letters.
- **AI client configs keep their comments** — adding, updating, repairing, or
  removing Switchboard's entry in an AI client's configuration, Codex
  included, now keeps your comments and key order, and an unreadable VS Code
  or Cursor configuration is repaired in place instead of reopening the
  install link.

### Security

- **Verified update information** — from this version on, Switchboard checks a
  signature on the update details it receives, including the version, release
  notes, download links, and urgency, before offering an update. A withdrawn
  release, or one that needs a newer macOS, is no longer offered, and Settings
  → Updates notes when update information hasn't been refreshed recently.
- **Sign-ins expire** — a browser sign-in left unfinished for more than 10
  minutes no longer completes; start a new one from the app.

## [1.23.0] - 2026-08-12

Switchboard 1.23.0 cuts background work, makes service logs reliable and
controllable, and hardens configuration and AI connections.

### Added

- **Pause service logs without losing your place** — service-panel logs now
  have a Pause control that stops collection while keeping displayed lines,
  then resumes with bounded recent output.

### Changed

- **Disabled tools are genuinely dormant** — turning off a tool now stops its
  owned tasks and processes and unloads optional state, while hidden or inactive
  screens suspend work they do not currently need.
- **Faster large logs and route loading** — large log timelines process updates
  more efficiently, and app surfaces load only when needed.
- **Lighter, fresher AI connections** — AI clients use a lightweight bundled
  relay and receive capability-catalog changes when the app's available tools
  change instead of repeatedly polling for them.

### Fixed

- **Reliable service log sessions** — service panels no longer duplicate,
  mix, or miss output when switching services, pausing, closing, or reopening
  the view.
- **Safer service discovery** — Switchboard no longer sends HTTP probes to
  Redis or unknown ports during discovery.
- **Accurate Docker services and logs** — stopped containers retain the right
  status, log timestamps stay ordered correctly, and unavailable actions are
  disabled instead of appearing usable.
- **Correct Numerics collection and alerts** — dashboards poll only when their
  active/background settings require it, and alerts name the configured
  threshold that was crossed.
- **All-or-nothing configuration changes** — settings, stacks, presets, resets,
  and restores now leave both saved data and live state unchanged if any part
  of persistence fails.

### Security

- **Exhaustive capability ownership and safer diagnostics** — every backend
  capability now has an authoritative owner, and copied diagnostics redact
  secrets and local paths. This is a critical release because disabled
  capabilities could previously retain optional background work.

## [1.22.0] - 2026-08-07

Switchboard 1.22.0 lets your AI agent manage whole groups of services at
once, connects crashes to the leaked processes behind them, and gives you
one-click ways to clear out a leak.

### Added

- **AI agents can inspect and control whole stacks** — ask your agent to
  check the status of, start, or stop a group of related services in one
  request instead of one at a time.
- **Crash reports explain themselves** — when macOS closes something because
  it ran out of memory, Switchboard now checks whether a leaked process group
  you're already seeing caused it, and flags the connection.
- **Clear out a leak in one action** — dismiss or stop an entire incident (a
  family of related leaked processes) at once, with a preview of exactly
  what will be affected before you confirm.
- **Incidents show their age** — leak cards now show how long they've been
  running, so you can tell a stubborn leak from a busy moment.

### Changed

- **Attention counts make more sense** — a leak of hundreds of near-identical
  processes now counts as one thing to look at, not hundreds.

### Security

- **Safer process stopping** — stop actions now re-verify the exact process
  (not just its process ID) immediately before signaling it, closing a rare
  edge case where a reused ID could target the wrong process.

## [1.21.1] - 2026-08-04

Switchboard 1.21.1 keeps language choices consistent across the app, makes
locked MCP connections quieter, and clarifies the tray command center.

### Changed

- **Clearer tray controls** — compact rows hide secondary port details, status
  counters include their labels, mixed English and Arabic service details stay
  readable, and stop actions distinguish configured services from processes.

### Fixed

- **Language stays synchronized everywhere** — saved English and Arabic choices
  now propagate across every window, the tray command center, native tray menu,
  and notification labels, including after valid external settings edits.
- **Quiet MCP behavior while access is locked** — free and expired installs keep
  MCP clients connected with empty tool, resource, and prompt catalogs instead
  of reporting a startup failure. Catalogs refresh when access changes.
- **Correct signed-out membership response** — membership checks made while
  signed out now prompt authentication instead of reporting a Hub outage.

## [1.21.0] - 2026-07-27

Switchboard 1.21.0 adds azzuwayed Pro membership access alongside permanent
Lifetime ownership.

### Added

- **Included with azzuwayed Pro** — an active Pro membership now unlocks every
  paid Switchboard tool, including MCP runtime access, Resources, Stream, System
  Logs, Uptime, and Numerics.
- **Two ways to keep full access** — join azzuwayed Pro for Switchboard and
  other apps marked “Included with Pro,” or buy a Switchboard Lifetime license
  for permanent ownership of this app.

### Changed

- **Automatic access after sign-in** — Switchboard keeps or recovers an owned
  Lifetime license first, then uses Pro membership access when no Lifetime
  purchase is attached to the account.
- **Clearer access status** — License & Access now distinguishes azzuwayed Pro,
  Lifetime license, Trial, and Free, with the relevant membership,
  device-management, purchase, recovery, and activation controls for each.

## [1.20.0] - 2026-07-24

Switchboard 1.20.0 is a visual refresh — a new "Signal Blue" look with smoother
motion, more depth, and a cleaner window frame.

### Changed

- **A refreshed Signal Blue look** — a cooler blue palette across light and dark,
  smoother animations, frosted-glass chrome with a soft ambient glow, more depth on
  cards, glossier primary buttons, and a clearer active navigation item.
- **Cleaner window frames** — the title bars drop redundant labels for a simpler top edge,
  and Approvals moves out of the sidebar (still available from the command palette and the
  Home screen).

### Fixed

- **The tray matches your theme** — the menu-bar panel now follows light or dark mode
  instead of always showing dark.

## [1.19.0] - 2026-07-23

Switchboard 1.19.0 makes the free experience more capable, makes settings
easier to understand and recover, and gives updates a quieter,
urgency-aware path.

### Added

- **Save configuration exports** — Maintenance can now save a portable YAML
  export through the native macOS save dialog, with clipboard copy still
  available.
- **Reset interface preferences separately** — Maintenance can clear layout,
  filters, density, and other interface-only choices without deleting services
  or app data.
- **A useful MCP preview for everyone** — free and expired installs can inspect
  Access profiles, method groups, saved choices, exclusions, and context-cost
  estimates while runtime controls remain locked to Pro.

### Changed

- **More complete free tools** — Activity keeps its full timeline, Observer
  includes continuous discovery, details, and actions, and Ports includes
  intelligence, process actions, and the tray console without a Pro license.
- **Settings preserve intent and explain pauses** — dependent controls keep
  their saved values while disabled and name the setting or macOS permission
  blocking them. Appearance has its own section, Support is easier to find, and
  monitoring profiles no longer change Stream settings.
- **Update prompts now match urgency** — patch releases stay quiet in Settings,
  normal releases remain snoozable, and explicitly critical releases can show
  a persistent prompt. Download, install, and restart remain user-controlled.
- **Clearer tool configuration** — Resources shows the CPU and memory thresholds
  behind each sensitivity level, and disabled tools explain that their settings
  and data are preserved.

### Fixed

- **More reliable system-setting synchronization** — launch-at-login changes
  roll back cleanly on failure, and valid external settings-file edits refresh
  the app without overwriting newer state.
- **Centered macOS window controls** — the native traffic lights stay vertically
  centered in the main and About title bars at every display scale.

## [1.18.0] - 2026-07-17

Switchboard 1.18.0 makes AI access a first-class part of the app, streamlines
command approval review, and cuts background work across the main window.

### Changed

- **AI access has a dedicated home** — MCP now lives in permanent Overview and
  Access views with guided client setup, a clear capability catalogue, and its
  own activity history. Existing settings and configured clients continue to
  work.
- **Faster command review** — pending, approved, and combined views add focused
  filtering, compact details, command diffs, friendlier service names, and
  contextual approve or reject actions.
- **Lighter, more responsive operation** — large Activity histories render only
  what is visible, the main window uses native macOS chrome, English launches
  without loading the Arabic catalogue, and shared live-data sources remove
  duplicate background scans and refreshes.
- **Safer AI-triggered maintenance** — app-wide data reset and settings-file
  restore are now restricted to the Maintenance UI so an AI action cannot
  disable its own active connection mid-operation.

### Fixed

- **Readable AI exposure totals** — capability token totals, visible and hidden
  counts, and the largest contributor no longer disappear against the panel
  background.
- **More responsive Observer actions** — resolving a newly detected listener no
  longer waits behind its process scan or reappears from stale scan results.

## [1.17.0] - 2026-07-15

Switchboard 1.17.0 stays quieter in the background, keeps live information
fresher, and smooths out several dialogs and Numerics interactions.

### Changed

- **Lower background overhead with fresher live data** — Activity and service
  counts update as changes arrive, while work that is not useful in a hidden
  window pauses until Switchboard is visible again.
- **More responsive large-log searches** — searching and filtering very large
  log streams no longer blocks other interactions while results catch up.
- **Clearer operational feedback** — empty, loading, copy, and error states are
  more consistent, and failures during app-setting synchronization are shown
  instead of disappearing silently.

### Fixed

- **Dialogs stay open around dropdowns** — choosing from a menu or Select inside
  a dialog no longer dismisses the whole dialog, and the Numerics card editor
  keeps a stable size when switching tabs.
- **Numerics cards keep their shape while dragging** — mixed-size cards no
  longer squash or stretch as they move between grid positions.

## [1.16.0] - 2026-07-14

Switchboard 1.16.0 connects the app to your azzuwayed.com account, so a paid
license activates itself — no key to copy, paste, or lose.

### Added

- **Sign in with your azzuwayed.com account** — sign-in opens in your browser
  and hands back to the app; your session is stored in the macOS Keychain.
- **One-click license claim** — if your account has Switchboard Pro, claim it
  onto this Mac without typing a license key.
- **Send Feedback files a real ticket** — signed-in reports become private
  support tickets you can follow, with diagnostics attached only if you choose.

### Changed

- **One License & Access card** — account, license key, activated Macs,
  purchase, recovery, and deactivation now live in a single place, and failed
  claims explain exactly what went wrong and what to do next.

### Fixed

- License and claim errors now show a specific, actionable message instead of a
  generic failure.

## [1.15.0] - 2026-07-09

Switchboard 1.15.0 makes notifications actually useful — clicking one takes
you straight to what changed.

### Added

- **Clickable notifications** — native and in-app notifications now jump
  straight to the relevant uptime monitor, numeric card, port, or log view
  instead of just showing an alert.
- **Crash report shortcuts** — crash notifications and the System Logs view
  now let you open the actual crash report in one click.

## [1.14.0] - 2026-07-09

Switchboard 1.14.0 turns Docs into a richer local runbook hub, makes the Home
screen better at explaining what needs attention, and tightens command safety
around imports, AI access, and privileged launchd services.

### Added

- **Runbook-style Docs** — registered docs now build a richer local index with
  folder filters, related-document suggestions, Mermaid diagram rendering, image
  support, safe attachment opening, and better deep links.
- **Workspaces view** — Home can group services into workspace-oriented rows so
  it is easier to see which local projects are active, noisy, or waiting.
- **Safer sensitive commands** — individual commands can now force output
  redaction, and Switchboard recognizes more common secret shapes before showing
  command output in app surfaces or AI results.

### Changed

- **Clearer attention queue** — Home now explains more service states directly,
  including why a service needs attention and which action is most relevant.
- **Stricter command imports** — imported command bundles are checked against
  the same runnability rules Switchboard uses when launching actions, so refused
  shell/script/relative-path forms are blocked earlier.
- **More honest launchd controls** — system services that require elevated
  launchd access now show as privileged instead of appearing fully manageable.
- **Richer AI context for Docs and exposure** — AI clients can receive better
  runbook-hub metadata, filtering, related-doc hints, and exposure
  recommendations when the selected MCP profile allows it.

### Fixed

- **More resilient config loading** — malformed service or command entries no
  longer blank the whole setup at startup; Switchboard keeps the valid entries
  available and reports what needs repair.
- **Cleaner crash and observer triage** — repeated crash findings are grouped
  more clearly, and observer prompts now name only the actions available in the
  current profile.

## [1.13.0] - 2026-07-07

Switchboard 1.13.0 makes the app quieter in the background, easier to recover
when something fails, and sharper at explaining noisy Mac system logs.

### Added

- **Monitoring load guidance** — Home, Settings, and the tray can now warn when
  Switchboard's own monitoring work looks heavy, with a one-click switch to the
  Balanced profile.
- **Backup cleanup** — Maintenance can now clean old Switchboard backups from
  inside the app.

### Changed

- **Lighter tray behavior** — when the main window is hidden, Switchboard now
  slows background scans and pauses hidden frontend polling, then refreshes when
  the window returns.
- **Balanced by default** — new setups now start with the Balanced resource
  profile instead of the heavier Active profile.
- **Clearer System Logs triage** — error offenders now roll up per app, group
  related rotated files, show stale entries more honestly, and name the matched
  problem word in samples.
- **Cleaner System Logs sources** — discovered system log sources are grouped by
  app with filtering, hide/undo controls, and a pinned unified-log snapshot row.
- **Opt-in system log discovery** — System Logs discovery is tool-gated, and
  unified-log polling stays opt-in.
- **Switchboard web home** — release, update, and support links now use
  `https://switchboard.azzuwayed.com/`.

### Fixed

- **Better failure recovery** — Switchboard now reports and recovers from more
  backend loop failures, frontend render crashes, stalled MCP socket reads, and
  malformed process names without silently dropping app features.
- **Bounded log work** — large log streams and cleared-line tracking now stay
  bounded during long sessions.

## [1.12.1] - 2026-07-04

Switchboard 1.12.1 makes the AI Integration disabled state clearer and moves licensing email to the Switchboard address.

### Changed

- **Clearer AI Integration disabled state** — AI clients now get a more actionable message when MCP access is disabled, and Switchboard can still show configured-client warnings in the Tools drawer while AI Integration is off.
- **Switchboard licensing email** — license receipts and support/admin messages now come from `switchboard@azzuwayed.com`.

## [1.12.0] - 2026-07-02

Switchboard 1.12.0 turns the app into a sharper Mac command center for AI-assisted development, with richer MCP context, notification history, in-app feedback, and a full Arabic product-copy sweep.

### Added

- **AI-dev command center** — new home, onboarding, and MCP surfaces help you see local services, ports, logs, resources, AI runtimes, and workspace context before an AI tool acts on your Mac.
- **Richer MCP access** — exposure profiles, search-first service discovery, prompts, uptime tools, split log access, environment briefing, AI runtime inventory, workspace map, and structured service creation give Claude Code, Cursor, Codex, and other tools more useful local context without direct shell access.
- **Notification history** — Activity now includes a notification sub-view, backed by a local history log and MCP access, so missed service/update/observer alerts are still visible later.
- **Feedback and crash reporting** — send a reviewed bug, crash, or suggestion report from inside the app, choosing which logs, service snapshot, and error details to include.

### Changed

- **Interface polish** — app toolbars, sidebar grouping, density controls, popovers, panels, and RTL layering are more consistent across the main surfaces.
- **Arabic copy refresh** — Arabic app and website text now uses a consistent product glossary for AI tools, MCP, Observer, Numerics, uptime checks, service stacks, feedback reports, and licensing.

### Fixed

- The main window now stays on-screen after display changes, including external monitor disconnects.

## [1.11.0] - 2026-06-23

Switchboard 1.11.0 introduces Numerics — a new paid tool for building live metric dashboards from JSON HTTP endpoints — and adds crash-report surfacing in the Activity page.

### Added

- **Numerics tool** — create live metric dashboards powered by JSON HTTP endpoints. Organise dashboards with drag-to-reorder cards; configure per-card endpoint, auth headers, poll interval, value format (number, duration, bytes, percentage), breach thresholds with sidebar badge, and optional secrets. Export and import dashboards with merge preview. Sample data for quick evaluation. Cards dim when disabled and show a freshness footer.
- **Crash reports in Activity** — the Activity page now surfaces crash reports and shows a cold-start liveness baseline so you can tell whether a launch succeeded or crashed before the UI appeared.

### Fixed

- Numerics: closed 8 race conditions, resource leaks, and correctness bugs in the poll/refresh pipeline.
- Numerics: card editor fields now disable correctly when master toggles are off.
- Numerics: export and import hardened against edge cases; pause-when-unfocused works correctly.
- The app now launches with zero compiler and linter warnings.

## [1.10.0] - 2026-06-22

Switchboard 1.10.0 refines stacks (formerly service groups) with a management UI and import/export, adds user presets and service ownership declarations, upgrades the Observer with port-attention signals and vendor grouping, and brings health-check output to the detail panel — plus a batch of fixes.

### Added

- **Stacks management UI** — a dedicated Stack Editor for assembling, reordering, and saving service stacks. Complemented by stack cards on the dashboard and stack-aware config import/export.
- **Stop order overrides** — give stack members an explicit stop-order number when the default reverse-start sequence isn't right (e.g. proxy before database).
- **Stacks in config import/export** — a config bundle can now include its stacks so importing a set of services also wires up their start/stop sequence.
- **User presets** — save any reviewed service as a reusable preset, then insert it with one click. Manage presets from the Services page.
- **Service ownership** — a service can declare the launchd labels it owns, so the Observer automatically adopts matching discoveries instead of flagging them as new.
- **Observer port attention** — the Observer now detects three port signals: when a service's port is blocked by another process (PortBlocked), when a dev server fell back to its +1 port (PortDrift), and duplicate listeners.
- **Observer vendor grouping** — same-vendor findings collapse into a collapsible group with a dismiss-all action, cutting inbox noise from multi-process services.
- **Health-check output** — the service detail panel now shows the health-check command and its last output, plus supports "degraded" exit codes for a three-way health state.
- **Last-command line** — dashboard cards and rows now show who last acted on a service and when (e.g. "Stopped 3 hours ago · MCP"), without opening the detail view.
- **Select-all for approvals** — importing a config bundle with many commands? Approve them all with one click instead of checkbox-by-checkbox.

### Changed

- **Service Groups → Stacks** — the grouping feature is now called "Stacks" everywhere, and `service.group` has been renamed to `service.category`. Your existing `groups.yaml` file is automatically migrated to `stacks.yaml`.

### Fixed

- Launchd discoveries now set the service's ownership label automatically, so follow-up Observer scans adopt sibling findings without extra steps.
- Unplugging an external monitor while maximised no longer strands the window off-screen; the window re-centres automatically.
- Claude Code is now detected regardless of where it's installed (npm global prefix, Volta, or elsewhere).
- Update notification badges and banners render correctly across all surfaces.

## [1.9.0] - 2026-06-19

Switchboard 1.9.0 adds service groups, external uptime monitoring, a revamped Tools page, and per-tool AI access controls — plus bundled Switchboard documentation and a batch of reliability fixes.

### Added

- **Service Groups** — group services into ordered stacks from the Services dashboard. Start a group and Switchboard brings each member up in sequence, waiting for readiness before moving on. Groups carry their own approval policy (confirm, trust, or skip risky actions).
- **Uptime monitoring** — a new Uptime tool (Switchboard Pro) lets you register external URLs and APIs to watch. Switchboard checks them on your chosen interval, tracks 24h and 7d availability, and notifies you when a site goes down or comes back up.
- **Bundled Switchboard docs** — the Docs tool now ships Switchboard's own documentation built in, so you can look things up without leaving the app. Your own registered doc sources appear alongside in a separate corpus.

### Changed

- **Tools page** — the Tools surface is now organized into sections (Core / Observability / System), searchable and filterable by status or MCP availability, with a card grid and a slide-out detail drawer per tool. Beta tools are hidden by default.
- **Per-tool AI access control** — each AI-capable tool now has a dedicated AI access toggle. Opt a tool out of MCP exposure without disabling it in-app. The control lives in the tool's drawer on the Tools page.
- **Stream log sources** — log output is now opt-in per source; the stream check gate output is more compact.
- **MCP agent support** — Qwen Code is now a detected agent with full installer support. Stale install paths are detected and surfaced in the connector UX. Structured-content wrapping and capability-aware instructions are fixed.

### Fixed

- Disabled tools no longer surface data to AI agents.
- Stale observer adoption decisions are now retained safely across restarts.
- Label editor controls and timeline action localization corrected.
- Exponential backoff added for repeatedly-panicking log-source streams.

## [1.8.0] - 2026-06-17

Switchboard 1.8.0 makes the app modular: turn individual tools on or off from a new Tools page, with clearer pricing built around Switchboard Pro. Plus smarter sidebar badges, better AI-agent session management, and lifecycle insight into every service.

### Added

- **Tools page** — enable or disable individual tools (Stream, Activity, System Logs, Observer, Resources, Ports, AI agents, Maintenance) independently, each with its own settings. Core service management stays free and always on.
- **Resources tool** — a per-service live CPU and memory lens (Switchboard Pro).
- **Maintenance tool** — config folder, diagnostics export, config import/export, and backup restore, now grouped together and free.
- **AI agent session cleanup** — the AI agents page now groups bridge helpers and their parent AI sessions, flags stale ones, and offers a confirmed cleanup.
- **Configurable AI launch** — choose whether Switchboard must already be running for AI clients, or auto-start hidden in the tray.

### Changed

- **Switchboard Pro** — the paid license is now "Switchboard Pro", with pricing organized per tool. Free tools (Activity, Docs, Observer, Ports, Maintenance) are fully free and unlimited; paid tools are Stream, System Logs, Resources, and AI agents.
- **Smarter sidebar badges** — badges now appear only when something needs you, color-toned by urgency, instead of always-on counts. The sidebar is grouped for easier scanning.
- **Service lifecycle insight** — services show a lifecycle state (Monitor only / Status only / Partial / Needs config) so you can see at a glance what still needs setup.
- **Unlimited services and docs folders** on the free tier.

### Fixed

- Diagnostics export, config import/export, and backup restore are no longer gated behind a license.

## [1.7.0] - 2026-06-15

Switchboard 1.7.0 is a broad interface refresh: a more consistent, more compact UI across every screen, a sidebar that adapts to your window size, and new density controls — plus reliability fixes for the AI-agent integration.

### Changed

- **Consistent interface across every screen** — toolbars, headers, and controls now look and behave the same way everywhere, so the same action always lives in the same place.
- **Adaptive sidebar** — the sidebar now fits your window: full labels when there's room, an icon-only rail when space is tight, and a slide-over drawer on narrow windows.
- **Density controls** — a new global density setting lets you fit more on screen, with per-screen overrides for Logs and Ports.
- **Decluttered Logs** — the Logs surface is cleaner and easier to scan.
- **Fewer upgrade prompts** — locked features nag less, with the upgrade prompt consolidated instead of repeated on every row.

### Fixed

- More reliable AI-agent (MCP) health checks and diagnostics.
- Logs control fixes.

## [1.6.0] - 2026-06-10

Switchboard 1.6.0 polishes the AI-agent integration, adds two new privacy and update settings, and fixes system-log accuracy.

### Added

- **AI agent improvements** — configured agents (Claude Code, Cursor, etc.) can now be removed from the MCP page, and their config files opened for editing directly (Switchboard Pro)
- **AI health check** — AI agents can run a read-only guard report to surface forgotten services, port conflicts, and recent failures before acting — no scans or mutations triggered (Switchboard Pro)
- **Auto-install updates** — optional setting (Settings → Updates, off by default) auto-applies a downloaded update with a 10-second cancelable countdown
- **Redact command output** — new privacy setting (Settings → Security, off by default) replaces all stdout/stderr in Activity, AI results, and diagnostics with `[output omitted]`
- **Replace-mode config import** — Config Import dialog now has a Replace toggle that makes your config exactly match the imported bundle, removing unrecognized services and commands

### Changed

- Observer inbox now groups by service — one entry per underlying service instead of one per detection signal, reducing noise when a single service triggers multiple signals

### Fixed

- System logs no longer mis-flags benign lines as errors (e.g., "Default" was incorrectly matching "fault") — error counts and offender rankings are now accurate
- Deleting a service now cleans up its orphaned command configurations and approvals

## [1.5.0] - 2026-06-09

Switchboard 1.5.0 adds a System logs tab that surfaces the crashes and noisy
logs your Mac generates, connects Switchboard to your AI coding agents over MCP,
and brings discount codes to checkout.

### Added

- **System logs.** A new System tab in Logs shows what your Mac itself is
  logging — recent app crashes (with the worst offenders and when they last
  happened) and the log files spamming the most errors — so background crashes
  you'd never have noticed show up in one place. Optional crash notifications
  let Switchboard tell you the moment a new crash report appears.
- **Connect your AI coding agents.** Switchboard now runs a built-in MCP server,
  so agents like Claude Code, Cursor, VS Code, and Claude Desktop can see and
  control your services through Switchboard's guardrails instead of running raw
  shell commands. One click installs it into the agents you already have. Every
  AI-driven action shows up in the Activity timeline with an "AI" badge.
  (Switchboard Pro)
- **Discount codes.** Checkout now has a promo-code field with a live discount
  preview, and a dismissible banner advertises the current offer.

## [1.4.1] - 2026-06-09

Switchboard 1.4.1 makes license help self-service: reset your devices yourself,
and reach support through a proper contact form.

### Added

- **Reset your devices yourself.** Sold, lost, or wiped a Mac and can't free its
  slot from the app? The new Reset my devices page frees all your activation
  slots — enter your email and order number, then activate on the Mac you're
  using now. When you hit the device limit, Switchboard now links you straight
  to it.
- **Contact form.** A new Contact page for licensing, billing, and general
  questions — your message reaches support by email, and replies go to your
  address. (Bug reports still go to GitHub Issues.)

### Changed

- **Easier to get help.** The FAQ now answers the common device questions — how
  many Macs a license covers, freeing the slot from a Mac you no longer have, and
  moving your license to a new Mac — and the privacy page documents what the
  contact form collects.

## [1.4.0] - 2026-06-08

Switchboard 1.4.0 introduces the free and Switchboard Pro tiers, a preview of MCP
support, and a thorough Arabic polish pass.

### Added

- **Free and Switchboard Pro tiers.** Switchboard is now free to use for up to 5 active
  services, with service-down and new-listener alerts and basic start/stop
  included. A one-time **Switchboard Pro** license (or the 7-day trial) unlocks the rest:
  unlimited services, per-service CPU/memory, full activity history, manual log
  sources and diagnostics export, backup restore and config import/export, the
  port intelligence layer and tray port console, the Observer detail view and
  actions, and unlimited docs folders. Extra services you set up during the trial
  are never deleted — they simply lock to view-only until you activate or upgrade.
- **MCP is coming.** A new "MCP" entry in the sidebar previews Model Context
  Protocol support: letting an AI agent reach a scoped set of your services
  through Switchboard's command guardrails and approvals, instead of running
  arbitrary shell commands. It's an informational preview for now.

### Changed

- **Switchboard Pro is easier to recognize.** The app's title-bar Switchboard Pro badge is now
  a small yellow crown instead of another text pill, with the same accessible
  license label. The pricing page uses the same crown cue for the Switchboard Pro plan.
- **Arabic, polished throughout.** Right-to-left layout is corrected across
  service details, onboarding, logs, docs, ports, the tray, the Command Center,
  and the About window, and observer, discovery, and port messages now read in
  natural Arabic instead of English.

## [1.3.0] - 2026-06-08

Switchboard 1.3.0 is a big upgrade to the Logs view, plus a simpler first run
and a clearer activity timeline.

### Added

- **See errors in your logs.** Command-based log sources now show what a service
  writes to its error stream (stderr), tinted red, so failures aren't invisible.
  Turn it off in Settings → Logs if a command is noisy on stderr.
- **Filter and search logs properly.** Filter the Logs view by level
  (error/warn/info/debug/trace), wrap long lines, and search with an optional
  regular-expression mode, case sensitivity, and a live match count.
- **Per-line actions.** Hover any log line to copy it, focus the view on just
  that one source, or jump straight to the related service or its Activity
  timeline.
- **Keep your scrollback — or don't.** A new "On leaving Logs" setting keeps the
  Logs buffer when you navigate away and catches you up on what you missed, or
  starts fresh to save memory. The default follows your resource profile.
- **Pick your language on first run.** The welcome screen now has an English /
  Arabic switcher.

### Changed

- **Simpler first run.** Onboarding goes straight from welcome to detecting your
  services to an optional tidy-up and finish — fewer setup screens to click
  through. Launch-at-login, notifications, and command-output redaction use
  sensible defaults you can change any time in Settings.
- **Clearer activity timeline.** Only genuinely failed commands and actions count
  as failures; "degraded" and "unknown" health changes now read as states to
  look at rather than failures, each with its own label, and the layout is
  tighter so the detail column has more room.
- **Tidier Logs sidebar and update banner.** The Switchboard activity overlay
  moved into the Built-in group, log commands that replay old history no longer
  pile up duplicate lines, and the update banner fits on one line without
  cropping the release notes.

### Fixed

- **Cleared logs stay cleared.** Clearing a command-based log source no longer
  replays the same lines on the next refresh.

## [1.2.2] - 2026-06-08

Switchboard 1.2.2 polishes license receipts, admin workflows, and update
restart behavior.

### Added

- **Switchboard receipts.** Payment receipts now come from Switchboard instead
  of Paylink's fee report, with Switchboard branding, Arabic and English
  labels, a language toggle, Riyadh timestamps, customer mobile, and clearer
  order and payment references.

### Changed

- **Cleaner receipt layout.** Seller details are easier to scan, the order
  number label is clearer, and extra payment-provider wording has been removed.
- **Roomier license admin console.** The admin dashboard and action areas now
  use the available page width and refresh more cleanly after changes.

### Fixed

- **Smoother update restart.** After installing an update and restarting,
  Switchboard now returns to the foreground.
- **Private license notes stay private.** Customer-facing disabled-license
  messages no longer expose the operator's internal reason.

## [1.2.1] - 2026-06-07

Switchboard 1.2.1 smooths out buying and managing your license and quiets the
unified Logs view.

### Added

- **Download your invoice.** After paying — or anytime from the new key-recovery
  page — you can download your official payment receipt.
- **Lost your key? Get it back yourself.** A new recovery page re-shows your
  license key from your email and order number, with no waiting on support.
- **Clearer license messages.** If activation is blocked — a device limit
  reached, or a refunded or disabled license — Switchboard now explains exactly
  what happened and what to do, in English and Arabic, right where you enter the
  key.

### Changed

- **Calmer unified Logs.** Long log lines stay on one row with horizontal scroll,
  duplicate file sources collapse together, new-line highlighting is more
  subtle, and a log file that doesn't exist yet stays selectable while it waits
  to appear.
- **Refined onboarding layout.**

### Fixed

- **More reliable post-payment page.** After checkout, the success page reliably
  shows your key even if the browser lost its session, and never displays a stale
  order from an earlier attempt.

## [1.2.0] - 2026-06-07

Switchboard 1.2.0 brings command approvals front and center, makes the Observer
quieter and easier to act on, and unifies how updates install.

### Added

- **Approvals is now its own screen.** Commands waiting for your approval live at
  a dedicated Approvals destination in the sidebar and command palette, with the
  pending badge moved there from Settings. Pending commands sort to the top, show
  at-a-glance pending/approved counts, and the review area uses the full window.
- **Grouped Observer findings.** When Switchboard spots new local activity, it
  now groups related signals into one probable service instead of a wall of raw
  detector hits — reflected everywhere it counts attention: the Command Center,
  sidebar badges, the tray, and the Observer inbox.
- **Tidier onboarding discovery.** First-run setup groups related launchd, project,
  and live-port detections so you can add them as a single reviewed service.
- **One consistent update experience.** The update banner, About, and Settings now
  share the same calm update card with inline release notes, slim progress, and a
  tucked-away More menu — and you can install an update directly from Settings.

### Fixed

- **Wider setup and Settings.** Settings and the onboarding review screens now use
  the full window instead of a narrow column, and the "nothing detected" summary
  no longer shows a bare `0`.
- **Calmer Observer cards.** Review & add and Stop stay one click away; Snooze,
  Dismiss, and Ignore move into a compact More menu. Findings you've already
  adopted now clear themselves from attention surfaces.
- **Less onboarding noise.** Switchboard no longer flags itself during setup,
  keeps stopped Homebrew services visible (just unselected), and names any
  discovery source it skips.
- **Trimmed tray header.** The tray Command Center no longer repeats its status
  and last-checked lines.
- **Safer Docs indexing.** Pointing Docs at a broad or stale folder can no longer
  bog down the app: overly broad home folders are rejected, heavy directories are
  skipped, and a folder with no Markdown now shows a clear empty state explaining
  what was scanned instead of a blank pane.

## [1.1.3] - 2026-06-06

Switchboard 1.1.3 is a maintenance release with no user-facing changes.
It is internal groundwork: the app's largest modules were split into smaller,
more maintainable pieces, and the local release and smoke-test tooling was
strengthened so future updates ship more safely. Everything you interact with
behaves exactly as it did in 1.1.2.

## [1.1.2] - 2026-06-06

Switchboard 1.1.2 is a reliability-focused maintenance release that makes local
release checks stricter and diagnostics easier to trust.

### Added

- **Stronger local release checks.** The release path now catches missing
  artifacts, stale bundled release notes, incorrect update-manifest routing, and
  prerelease/latest mismatches before publishing.
- **Safer diagnostics counters.** Diagnostics now include local-only numeric
  counters for listener attribution, resource sampling, and live log batching —
  without service names, command arguments, paths, or raw log text.
- **Built-app smoke validation.** A new local smoke check verifies the packaged
  app bundle, offline update-manifest parsing, and the What’s New notes bundled
  into the app.

### Changed

- **Better timestamp ordering.** Logs with log4j or Python-style comma
  fractional timestamps now sort by their parsed log time in the merged Logs
  stream.

## [1.1.1] - 2026-06-06

Switchboard 1.1.1 is a small release focused on smoother runtime behavior and
broader Mac compatibility.

### Changed

- **Universal Mac builds.** The direct download now ships as one universal macOS
  build for both Apple Silicon and Intel Macs.
- **Smoother live logs.** Busy log bursts are grouped into small updates before
  they render, so the Logs screen stays calmer under noisy services.
- **Lower new-arrival overhead.** When a new local listener appears, Switchboard
  now samples only the newly-seen process instead of scanning the whole process
  table for attribution.

## [1.1.0] - 2026-06-05

Switchboard 1.1 sharpens the main workflow around the things you forgot were
still running, and makes the busiest surfaces easier to scan.

### Added

- **Command Center home.** The app now opens to a home view with service status
  counts, a needs-attention queue, port-conflict summary, and quick access to
  your services. The Services dashboard now lives at its own Services section.
- **Instant new-arrival awareness.** Switchboard can notice new local listeners
  as soon as they bind a port, notify you, and surface them in Observer without
  requiring the continuous Observer engine.
- **Per-service resource view.** Service details now include a Resources tab
  showing live CPU and memory for the process currently bound to that service's
  port.

### Changed

- **Activity now lives with Logs.** The Logs screen has Stream and Activity
  views, so log lines and structured timeline events share one destination.
- **Live logs are steadier under load.** Long-running command log sources stay
  attached instead of rerunning on every refresh, busy bursts are paced into the
  UI, and log work stops when the page is closed or paused.
- **Monitoring controls are clearer.** Settings now separates free new-arrival
  awareness from Switchboard Pro-only continuous Observer automation.

### Fixed

- **Ports now call out true conflicts only.** The Command Center conflict
  summary focuses on actual port conflicts instead of treating every occupied
  port as a problem.

## [1.0.0] - 2026-06-04

Switchboard 1.0 — the first stable release.

### Added

- **Pricing is live, and the free tier stays free.** Switchboard is genuinely
  useful for free: custom services, start/stop/restart with approval review, the
  central log viewer, basic port visibility and health, a manual "Scan now," and
  service-down notifications. A one-time **Switchboard Pro license** unlocks the advanced
  monitoring — the continuous Observer, resource-anomaly detection, deeper port
  intelligence, and advanced notifications. One purchase covers up to 3 Macs, with
  updates and support through the next major release.
- **7-day full-feature trial on first launch.** Every fresh install starts with
  everything unlocked for 7 days — no account, no card — then returns to free use.
  A small access badge by the app name shows Free, Trial (with days remaining),
  or full Switchboard Pro access at a glance, and Settings → License & Access handles
  activation, the trial countdown, and the upgrade.
- **Follow one incident across surfaces.** Focused links now connect the Observer,
  Activity log, Services, and Logs, so you can jump straight to the same finding in
  each place instead of hunting for it.

### Changed

- **Interface polish.** Tidier spacing between Settings sections, and corrected
  Arabic plural wording across the app's counters and the trial countdown.

## [1.0.0-beta.25] - 2026-06-03

### Changed

- **Less jumpy action feedback.** Short-lived success and error messages in
  Settings, Observer, Ports, Tray, and bulk service actions now appear as toasts
  instead of moving the surrounding interface around. Longer-running and
  blocking states still stay inline where they need attention.
- **Download count now tracks the latest Mac installer.** The website badge now
  reads the current release's `.dmg` count instead of summing every older beta,
  matching the public mirror's latest-installer retention policy.

### Security

- **Safer diagnostics sharing.** Copy diagnostics now produces a minimal support
  report that leaves out command output, command IDs, local paths, process IDs,
  and observer titles while still including enough non-identifying app
  environment details for troubleshooting.

## [1.0.0-beta.24] - 2026-06-03

### Changed

- **Signed and notarized by Apple.** Switchboard is now signed with an Apple
  Developer ID and notarized by Apple, so the downloaded app opens like any
  other Mac app — no more Terminal command or "app is damaged" warning on first
  launch. Existing installs update to the notarized build automatically.

## [1.0.0-beta.23] - 2026-06-03

### Added

- **Anonymous usage statistics (opt-out).** So we can tell roughly how many
  people actively use Switchboard, the daily update check now reports an
  anonymous, aggregate count — no account, no identifiers, and no IP address is
  stored. It's on by default; turn it off anytime in **Settings → Privacy**. See
  the [privacy page](https://switchboard.azzuwayed.com/privacy.html)
  for exactly what is and isn't collected.

## [1.0.0-beta.22] - 2026-06-02

### Added

- **Switchboard diagnostics in the Logs view.** A built-in log source now
  surfaces Switchboard's own warnings and errors right alongside the services
  it manages, so the app's own problems show up in the same place you already
  watch. It's on by default; hide it from the Logs sidebar and bring it back any
  time from Settings → Logs.
- **Collapsible service groups with Start all / Stop all.** Each group on the
  dashboard now collapses, and its header has bulk Start all / Stop all buttons
  (stop-all still asks first).
- **Undo for "Mute forever".** Muting a service forever now shows an 8-second
  undo toast, so an accidental click is one tap to reverse. Timed mutes are
  unchanged.

### Changed

- **The dashboard refreshes itself after an import.** Importing a config updates
  the dashboard in place instead of waiting for you to navigate away and back,
  and it opens the approval review automatically when the import added new
  commands.
- **Clearer status and error cues.** The connection port lookup shows a loading
  spinner, failed log-export-to-clipboard explains what went wrong in plain
  language, and a few error states no longer rely on color alone.

## [1.0.0-beta.21] - 2026-06-02

### Added

- **Workflow personalities.** New setup and Settings choices tune Switchboard
  for AI/vibe-coding sessions, backend/infra work, minimalist use, or power
  observation, including matching monitoring defaults and interface density.
- **Staged in-app updates.** Update banners now download first, install when
  you choose, then ask when to restart instead of immediately relaunching the
  app.
- **Optional background update downloads.** Settings → Updates can download a
  newly detected version in the background while still requiring your approval
  before install or restart.

### Changed

- **Update preferences live in Settings.** The About window keeps manual update
  checking and install progress, while automatic check/download preferences are
  configured in Settings → Updates.
- **Restarting after an update is safer.** Switchboard now waits for active
  service actions to finish before enabling Restart now.

## [1.0.0-beta.20] - 2026-05-31

### Added

- **Tray dev-port console.** The Command Center now shows local dev-server
  ports directly in the tray with quick actions to copy the port, open frontend
  URLs, or stop the owning process.
- **Curated free-port reference.** Common frontend, database, service, and
  debug ports are available from a collapsed Free ports section when you need a
  quick "what can I start on?" check.
- **Dev-port conflict notifications.** Port conflict alerts now focus on common
  development ports and have their own setting.

### Changed

- **The tray is more control-focused.** Running and degraded dev servers are
  prioritized, active/free dev-port counts are split, and free-port chips are
  passive labels instead of copy buttons.

### Fixed

- **The menu-bar count refreshes more reliably.** The running-service number now
  updates after liveness scans instead of waiting for a tray rebuild.
- **Port-stop errors are clearer.** Structured backend failures now show their
  readable message instead of `[object Object]`.

## [1.0.0-beta.19] - 2026-05-31

### Added

- **New branded macOS installer window.** The DMG now opens with a polished
  Switchboard install background, clear app-to-Applications drop zones, and a
  sharper Retina-ready layout.

### Changed

- **The app is branded as Switchboard.** Menus, tray labels, update banners,
  About, the README, and the website now use "Switchboard by Azzuwayed" for the
  public product name.
- **The DMG install flow is more reliable.** Release builds now use a custom
  dmgbuild layout so the Finder window is cleaner and less dependent on
  Tauri's default DMG metadata.

## [1.0.0-beta.18] - 2026-05-29

### Added

- **Health checks are editable in the service editor.** Services can now use
  none, HTTP, command, Homebrew, or Docker health probes, including
  monitor-only services that do not have start/stop commands.

### Changed

- **Active monitoring is the default for new setups and resets.** Fresh installs
  now start with proactive discovery, resource monitoring, faster checks, and
  denser unified-log polling enabled.
- **Service groups are easier to edit.** The fixed group picker is now an
  editable suggestions field, so custom group names and ungrouped services are
  preserved.
- **Setup and Add Service flows are clearer.** Onboarding, empty-dashboard,
  tray, Docs, and manual-log surfaces now point more consistently toward
  detecting services first, then reviewing what to add.

### Fixed

- **The native tray menu no longer rebuilds on every status-count update.** An
  open right-click tray menu now stays open instead of being recreated while
  service counts change.
- **Removed the ineffective Activity Monitor reveal buttons.** Observer, Ports,
  tray, and failure-dialog actions no longer show a button that only opened
  Activity Monitor without selecting the process.

## [1.0.0-beta.17] - 2026-05-28

### Added

- **Unified Add Service flow.** Detection, listening ports, presets, YAML import,
  and custom services now open through one Add Service path. Presets are reviewed
  in the editor before they are saved, so you can adjust names, commands, health
  checks, and logs first.
- **Observer Ignore Forever.** Observer findings now have Ignore and Unignore
  actions, plus an Ignored view. Switchboard remembers smart fingerprints for
  noisy local processes, including resource anomalies whose PIDs change over
  time.

### Changed

- **First-run setup starts with detection.** Onboarding now leads with local
  service detection, offers presets/import/restore/manual setup as secondary
  paths, includes monitoring power modes, and finishes by taking you straight to
  the dashboard.
- **Templates are now Presets.** The old Templates navigation has been folded
  into Add Service as reviewed starting points. Existing `/templates` links still
  land in the preset picker.
- **App identity and storage path updated.** The macOS bundle identifier and
  displayed config/log paths now use `com.azzuwayed.switchboard`.
- **Product copy is clearer about what Switchboard is for.** The app and docs now
  emphasize forgotten local services, AI-created port sprawl, unified logs, and
  safe local automation.

## [1.0.0-beta.16] - 2026-05-27

Major release — the post-audit rebuild. Adds the controls that were missing
when a service misbehaved (mute, ceilings, revoke, approve-once), centralizes
rogue-process actions, and finally lets you restore from a backup at first run.

### Added

- **Per-service mute / snooze.** Right-click a service (kebab menu) →
  Mute for 1h / 4h / until tomorrow / forever. Muted services stop generating
  attention badges, transition notifications, and tray attention entries until
  you unmute them. Use it when a service is known-quirky and you don't want
  the noise training you to ignore the badge.
- **Per-service resource ceilings.** Service editor → Resource ceilings.
  Override the global observer sensitivity for one service: `cpu: 20%` makes
  Switchboard alert sooner on a small helper that shouldn't be hot, or
  `cpu: 400%` lets a local LLM run hard without warnings. CPU and memory
  thresholds can be set independently.
- **Approve once.** Approval review now has an "Approve once" button next to
  "Approve selected". The approval is consumed on the next successful run, so
  the run after that prompts again. Useful for "try this flaky update one time"
  without giving the command standing approval.
- **Approval revoke.** Each approved command in the review surface now has a
  Revoke action with a double-confirm. The audit-trail entry stays; only the
  approved flag flips so the next run reprompts.
- **Fingerprint-change diff prompt.** When you edit a command's cmd/args/cwd,
  the approval review row now shows a "Previously approved" diff card with the
  old version struck through, so the re-approval is informed.
- **Inline approval panel in Settings.** Settings → Security now renders the
  full approval list inline (the old modal-launching button is gone).
- **Pending approvals badge.** The sidebar Settings icon and tray attention
  tile now surface the global pending-approvals count.
- **Port intelligence on action failures.** When a `start` fails because a
  port is held, the failure dialog now inlines the owner process + Kill /
  Reveal controls so you can resolve it without leaving the dialog. This is
  the canonical "AI agent walked to the next port" scenario the app exists
  to catch.
- **Running-action strip.** Actions in flight past 2 seconds render a
  one-line indicator below the action buttons with elapsed time and a
  "Tail in /logs" link.
- **Tray "Stop all running" button.** One click stops every running service
  with a direct stop action. Confirms first.
- **Tray port Kill / Reveal inline.** Port rows in the tray now expose
  Kill / Reveal directly — no need to open the main window.
- **Settings → Updates.** Auto-check toggle, last-checked timestamp, snooze
  countdown, and manifest URL override moved out of About into a proper
  Settings panel. The banner state machine and the panel share state.
- **Bulk action result sheet.** Bulk start/stop/restart used to flash an
  aggregate toast; now it opens a sheet listing every service's outcome
  with a retry-failed button.
- **Activity log export.** Export everything to JSON or CSV. Redaction-aware;
  CSV is safe against formula-injection.
- **Logs viewer polish.** Export the visible buffer to NDJSON, color-dot
  legend when the source sidebar is collapsed, clearer search placeholder.
- **Docs viewer polish.** Broken internal links now show an indicator, and
  a Refresh index button reloads the docs tree without restarting the app.
- **Service detail — recent activity.** Top 10 activity entries for the
  current service render below the controls, with "View all" deep-linking
  to `/activity` pre-filtered.
- **Onboarding — Restore from backup.** New fourth path on the path-choice
  step for returning-after-reset users. Lists the latest backup of each
  target file (services, commands, settings, approvals) and restores them
  as a coherent set. The current state is saved as a fresh backup first.
- **Onboarding — Detect heuristic explanation.** Hover the
  Recommended / Other split on the detect step to see what the heuristic
  matched on.
- **Onboarding — Confirm step shows services.** Replaces the "you're
  monitoring N services" count with the actual service list (name + kind).
- **Service editor — Logs section.** Pick a log source per service
  (file tail, command output, or none) directly from the editor. The
  unified Logs viewer used to require hand-editing YAML for any
  custom-built service; that gate is gone.
- **Service editor — Description / notes.** Optional notes field per
  service, surfaced as a subtitle on dashboard cards and at the top of
  service detail. Three months from now, "redis" finally says which redis.
- **Service editor — Duplicate.** Kebab menu item that opens the editor
  pre-filled from the source service.
- **Logs and Observer reachable from every nav surface.** `/logs` is in
  the command palette, the keyboard shortcuts include both `/observer`
  and `/logs`, and the tray footer promotes them above About.
- **Resource consumption profiles.** New Battery / Balanced / Active
  profiles in Settings → Monitoring tune the background polling cadences
  across status, observer, and unified-logs at once. Manual advanced
  edits show a Custom state.

### Changed

- **Service liveness is now one source of truth.** Dashboard cards, tray
  rows, and the status feed all reflect changes at the same time. The
  separate background poller is gone; the observer scan owns liveness.
- **One log viewer, not two.** The service-detail logs tab now opens the
  unified Logs view pre-filtered to that service.
- **Stable dashboard sort.** Cards no longer reshuffle on every status
  flip. Initial sort locks on load; explicit refresh re-sorts.
- **Rogue-process actions are consistent across surfaces.** Observer
  inbox, ports inspector, and service-detail discovered services now
  share one row of actions (Adopt / Reveal / Stop / Snooze / Dismiss /
  Copy) instead of three slightly-different variants.

### Fixed

- **Mute didn't survive an edit.** Saving a service from the editor used
  to silently clear its mute state. Mute now round-trips through the
  editor save.
- **Attention surfaces ignored mute.** Muted services were still counted
  in sidebar chips and the tray Attention tab. They aren't anymore.
- **Restoring one backup file at a time could fail.** Restoring services
  and commands separately tripped the cross-file validation on the
  intermediate state. The onboarding Restore path now writes every file
  before validating once, and rolls back the whole batch if anything
  fails (including deleting files that didn't exist before, so a
  partial restore can't strand orphan config).

## [1.0.0-beta.15] - 2026-05-27

### Added

- **Runtime diagnostics in support exports.** Switchboard now writes a bounded
  runtime log for backend warnings and includes a redacted recent tail when you
  copy diagnostics. This gives support/debug sessions useful context without
  flooding the export with dependency noise.

### Changed

- **Main window size and placement stick.** The main Switchboard window now
  restores its saved size, position, and maximized state instead of reopening
  across the full monitor work area every time.

### Fixed

- **Startup window no longer gets shoved around.** The About/What's New window
  now waits for the main window handoff to finish, so it is less likely to jump,
  animate twice, or appear behind the app during launch and tray reopen.

## [1.0.0-beta.14] - 2026-05-27

### Added

- **Stop process button on forgotten dev servers.** When Switchboard auto-detects
  an HTTP service (the kind that walks to the next available port without
  killing the previous instance), the detail panel now has a "Stop process"
  button next to "Open". One click opens a confirmation showing the exact
  `kill -15 <pid>` and the port + process name, then sends SIGTERM if you
  agree. This is the missing affordance for the core forgotten-server case
  the app exists to catch.
- **Custom service actions are editable in the GUI.** If a service has actions
  beyond the four standard ones — `status`, `clear-logs`, `fail`, anything you
  defined — the Edit modal now renders an editable row for each one with the
  same cmd / args / cwd layout as Start / Stop / Restart / Update. Previously
  these only showed on the read-only command-mapping panel and you had to drop
  into `commands.yaml` to change them.
- **"Discovered" pill on auto-detected services.** Services Switchboard
  detected for you (Docker containers, launchd jobs, port observations) now
  carry a small Discovered chip next to the kind chip on the dashboard card
  and detail header. Distinguishes them from services you configured by hand,
  without relying on the description text.
- **Launchd services get real logs.** Discovered launchd jobs used to render
  the Logs tab as "No log output" — Switchboard wasn't reading the plist's
  `StandardOutPath` / `StandardErrorPath`. Now it parses both during
  discovery and tails the configured file. Picks stdout first, falls back to
  stderr.
- **Arabic translation of the website.** The landing page and privacy
  statement are now available in Arabic with a right-to-left layout. A
  language toggle in the header switches between English and Arabic; deep
  links to sections (`#features`, `#install`, `#faq`, ...) work in both
  locales.

### Changed

- **Health summary stops calling everything "errors".** The detail panel's
  health rollup used to read `~5 ms avg · 100% errors` whether the service
  was stopped on purpose (Redis you hadn't started) or returning HTTP 404
  (reachable but degraded). Both produced false alarm. The summary now
  breaks down by health state — `~5 ms avg · 60% stopped · 40% degraded` —
  with zero-percent buckets dropped. The word "errors" is gone; each
  bucket names its own state.
- **Status-only services get a real action button.** Services with only a
  `status` command (typical for launchd agents) used to collapse the entire
  action row to a single hidden-overflow dropdown. The lone action is now
  rendered as a primary button so you can see and click it without opening
  a menu.
- **Edit modal: empty command rows collapse.** "Update" (or any unused
  primary action slot) no longer renders as three permanently-visible
  empty inputs. Collapses to a single "+ Add update command" button that
  expands when clicked. The `args` field also got more room — long
  `launchctl list com.foo.bar` style commands no longer truncate past the
  first word.
- **Less noise on the dashboard.** Project group cards drop a redundant
  "{count} services" chip (the summary line already carries the count).
  Single-service grid cards drop the small response-time sparkline at the
  bottom (it only showed up on some cards, making the dashboard feel
  uneven). The detail panel keeps its larger sparkline.
- **Less noise in the detail panel.** Last-check timestamps drop seconds.
  Probe lines no longer give the auto-generated command id ("redis-health-3")
  equal visual weight with the probe type — the id stays visible but
  smaller and muted below the type. The status pill moves to the left of
  the service name, matching every dashboard card. The two ellipsis
  controls that used to sit ~30px apart in the header (one for action
  overflow, one for the management menu) now use distinct icons. The
  overflow trigger itself drops the redundant word "More" alongside the
  three-dot glyph.
- **Forgotten-pin state.** Pinning a service to the Command Center now
  fills the pin icon, not just tints it — easy to see at a glance which
  services are pinned vs. not.
- **Dashboard grid stops leaving an empty cell.** When a group has an odd
  number of cards in a two-column layout, the last row used to render a
  visible empty cell on the right. The grid now stretches present cards
  to fill, no more gap.
- **Row layout doesn't sprawl on wide monitors.** Caps row width around
  1600px and centers it so each row stays readable on 4K displays.
- **Detail timeline has guidance when empty.** The "No command runs or
  status changes recorded yet" copy now points at how to populate it:
  "Run Start, Stop, or Restart from above to populate this timeline."
- **Default display scale is 125%.** New installs feel less cramped out
  of the box. (Existing settings are unchanged.)
- **Docs viewer: tighter rail, subfolder grouping, reliable highlighter.**
  Documents in subfolders group under their folder name. The side rail
  uses tighter padding so more docs fit at once. The TOC scroll-spy used
  to lag one heading behind or freeze entirely; now the active heading
  highlights as you scroll through it.
- **Settings backups list stays tidy.** Old backups auto-prune so the
  list doesn't accumulate forever, and rows render more compactly.
- **Settings sidebar follows the scroll.** Previously the section nav
  rail could freeze at the top while the content scrolled past; now they
  stay in sync.

### Fixed

- **i18n: "key '...status' returned an object instead of string" no longer
  appears anywhere.** Services declaring a `status` action used to display
  an i18next error string in place of the button label because the
  translation key clashed with a sub-namespace. Resolved at the structural
  level — action labels now live in their own leaf namespace and can never
  collide with sub-namespaces again.

## [1.0.0-beta.13] - 2026-05-26

### Added

- **Settings: backups list and one-click restore.** Switchboard already saved a
  backup of every config file before overwriting it or running a reset, but you
  had to dig into Finder to find them. The new **Backups** section in Settings
  lists every backup grouped by source file with its creation time, a Reveal in
  Finder action, and a per-row Restore. Restoring `settings.yaml` also re-syncs
  the OS Launch-at-Login registration so the toggle matches reality. Reset now
  also refreshes the section so the pre-reset backups appear immediately.
- **Settings: a real Continuous observer master toggle.** Previously the
  "Continuous observer" label was attached to the discovery toggle. There is
  now a real master switch above the observer settings that pauses both
  discovery and resource sampling at once; the discovery toggle is renamed to
  **Service discovery** so the two are no longer confused. When the master is
  off, every observer setting below it visibly grays out and refuses
  interaction (helper text spells out how to turn them back on).
- **Settings: resource anomaly sensitivity.** Two new controls under "Resource
  anomaly checks" — **CPU sensitivity** and **Memory sensitivity**, each
  Low / Normal / High. The row description swaps in the concrete threshold for
  the selected level (e.g. "Normal: alert when CPU stays above 90%"), so you
  can tune what counts as a runaway process for your machine without guessing.
- **Settings: section navigation rail.** Settings is now a two-pane layout
  with a sticky left rail listing every section (General, Monitoring, Logs,
  Security, Docs, Config, Backups, Danger zone). Click to jump; the active
  row updates as you scroll. End of the long-scroll-only Settings page.
- **Settings: gear icon in the title bar.** Quick visual signal that you're
  in Settings.

### Changed

- **Settings: unified interval pickers.** The four "how often" controls
  (service status, discovery, resource sampling, logs refresh) now share one
  widget with friendly labels — "5 sec", "1 min", "15 min". No more
  millisecond numbers in dropdowns and no more two different "Poll interval"
  controls with mismatched units.
- **Settings: Logs line cap is now a dropdown.** "Maximum lines kept in
  memory" used to be a number stepper that took 4,500 clicks to go from 500
  to 5,000. Pick from 200 / 500 / 1,000 / 5,000 / 10,000 instead.
- **Settings: display scale steps are 100% / 125% / 150%.** Cleaner spacing
  than the old 100/110/125/140 set. If you had 110 or 140 saved, the app
  picks the nearest supported step automatically on next launch — no manual
  intervention.
- **Settings: clearer notification toggles.**
  - "Notify on service transitions" → **Service state changes** ("Native
    macOS notification when a managed service starts, stops, or fails.").
  - "Observer notifications" → **New finding alerts** ("Notify when the
    observer detects a forgotten service, port conflict, or runaway process.
    Only fires after the same finding is seen twice.").
- **Settings: copy and label cleanup.** "Show Switchboard activity by
  default" → "Show Switchboard activity". The Copy diagnostics description
  now spells out that it excludes raw command output and approval
  fingerprints. The Reset all app data description enumerates every cleared
  file and points you at the Backups section for recovery.
- **Settings: visual polish.** Stronger contrast on the active option in
  segmented controls (Theme, Display scale, Sensitivity) — they were barely
  distinguishable from the inactive ones in dark mode. Docs folder paths
  collapse `$HOME` to `~` so they fit at a glance. The Indexed folders list
  now has a clear subheading separating it from the description. Import
  appears before Export, matching the "Import / export" heading.
- **All toggles now show their state by shape, not color alone.** Every
  switch in Settings (and elsewhere in the app) renders a small check or X
  glyph inside the thumb in addition to the existing green/dark color.
  Helps in light mode and for anyone who has trouble seeing the color shift.

## [1.0.0-beta.12] - 2026-05-26

### Added

- **Stale-process nudge.** Dev servers and other temporary listeners that
  have been alive for over 24 hours with measurable CPU now visibly escalate
  in the Observer inbox — the card gains a "Forgotten" badge, an inline
  "Started X ago. Still wanted?" prompt, and a native macOS notification
  titled "Forgotten local service" (localized in Arabic too). The
  escalation latches once set, so a brief lull in CPU doesn't reset the
  marker; only Adopt, Dismiss, Stop, or the process actually exiting clears
  it. Aimed at the AI-coding-agent failure mode where dev servers walk to
  the next available port and stack up four or five copies of the same
  thing, plus the classic "I forgot I started this last week."
- **Stop action on forgotten listeners.** A destructive Stop button appears
  on every forgotten temporary observation that has a live PID. It revalidates
  the PID is still bound to one of the observed ports (so a recycled PID
  doesn't get killed), sends SIGTERM, waits a few seconds, and escalates to
  SIGKILL only if the process hangs. The observation transitions to Resolved
  on success. You no longer need to flip to Activity Monitor or a terminal
  to clean up a forgotten dev server.
- **Observer activity timeline.** The Activity view now records observer
  lifecycle events — new finding, resolved, snoozed, dismissed, adopted,
  revealed — with filtering, search, and proper localized labels. You can
  trace "when did this finding first show up" and "why did it disappear"
  without leaving the app.
- **Compact / Comfortable density** toggle for the Observer inbox. The
  Standard / Advanced mode control also moved into the Observer surface
  itself so the view options live where you use them.

### Changed

- **Onboarding leads with Detect running services.** A fresh install now
  starts by scanning what's already on your machine before walking through
  templates or custom service entry — bigger payoff up front than the empty
  state was giving.
- **Observer ordering and clarity.** Active findings sort oldest-first so
  new discoveries append below existing rows rather than shuffling them.
  Skipped-source notices (e.g. "Docker Desktop is closed; container
  discovery is paused.") stay pinned long enough to read and clear on a
  healthy manual refresh instead of vanishing on the next scan tick.
- **Port stop confirmation copy.** The dialog now spells out that
  Switchboard re-checks the PID and port before sending SIGTERM, and that
  stopping a process doesn't delete service definitions or uninstall
  anything.
- **Switchboard's own dev listener no longer shows up in the inbox.** If
  you're running `pnpm tauri dev`, the Observer used to flag your own dev
  server as a finding. It doesn't anymore.

### Fixed

- **Process titles in the Observer inbox now show the real name.** macOS
  truncates the executable column it reports to 16 characters, so
  `/usr/libexec/duetexpertd` was showing up as "High CPU: **due**" and
  `corespotlightd` (under `/System/Library/...`) was showing up as "High
  CPU: **Library**". Switchboard now uses the full command path that `ps`
  also reports and renders the actual binary name.
- **Empty "/" pill next to "Resources".** System daemons that run at cwd
  "/" used to render a stray "/" evidence pill on the card; that pill is
  now suppressed for root and system paths.
- **`Select` dropdowns** no longer show always-visible scroll chevrons.
- **Internal observer and port action names** are humanized in the Activity
  filter and row labels (e.g. "Stop port process" instead of
  `stop-port-process`).

## [1.0.0-beta.11] - 2026-05-26

### Added

- **Unified Logs screen.** A new **Logs** view in the sidebar streams every
  configured log source — services with a `logs:` block, manual files you add,
  and Switchboard's own activity log — into one scrolling timeline. Sidebar
  multi-select picks which sources contribute; the toolbar adds pause/resume,
  free-text search, and a follow-tail toggle that disengages on manual scroll.
  Newest line stays at the top. Configurable from Settings → Logs (ring size,
  poll interval, include-activity toggle). Built for triaging live issues, not
  browsing history — bump the ring size if you need more scrollback.
- **Action-failure notifications.** When a Start / Stop / Restart / Update
  action you trigger fails (non-zero exit, timeout, or a runner error),
  Switchboard now sends a native macOS notification with the service name and
  the reason. Fires for both the in-app dashboard and the tray menu, so a
  tray-resident user with the main window hidden actually notices. Approval
  prompts and "service is busy" errors do not notify (those surface inline
  inside the app). Honors the same Settings → Monitoring → "Notify on service
  transitions" toggle.
- **Notification permission visibility.** Settings → Monitoring now warns
  inline if macOS has denied notification permission for Switchboard, with a
  link to System Settings → Notifications. Toggling notifications on triggers
  the macOS prompt instead of failing silently. The warning clears
  automatically the moment you grant permission and return to the app.
- **Onboarding.** A fresh install now lands on a guided setup flow instead of
  the empty dashboard. Pick monitored services, set defaults
  (Launch at login / notifications / redact output), and the next launch opens
  the What's New tab so you see what shipped in this version.

### Changed

- **Fixed the laptop overheating during normal use.** Out of the box,
  Switchboard no longer runs the optional observer scans (discovery + resource
  monitoring) — both are off by default; opt in from Settings → Monitoring.
  When they are on, scans run on the longer cadence the system needs (10 min
  discovery, 1 min resource sampling). Frontend animations and timers pause
  while the window is hidden. The tray icon and menu skip redundant macOS
  redraws. Net effect: near-zero idle CPU with the window hidden, and a much
  lighter foreground footprint when monitoring is enabled.
- **Notification text follows the app language.** Service-down / recovered
  notifications, observer alerts ("New local service", "Process needs
  attention", "Port conflict detected"), and action-failure notifications are
  all now translated into Arabic when the app is set to Arabic. (Observer
  summary bodies remain English for now — a future release.)
- **Notifications use the service's friendly name.** "API Gateway is running
  again" instead of "api-gw is running again".
- **Tray command center.** A new attention-focused tray panel groups the
  services that need a look (degraded, stopped, blocked actions) with one-click
  Restart / Start / Review actions. The previous flat per-service tray menu is
  still there as a fallback.
- **About window.** A refreshed brand-forward About tab plus a structured
  What's New renderer that reads the bundled release notes for the running
  build.

### Fixed

- **Observer notifications no longer get lost while the toggle is off.**
  Toggling observer notifications off used to silently consume any
  observations that crossed their debounce threshold during that window —
  toggling them back on never recovered those. Fixed.
- **System-notification dispatch failures now log to the activity log**
  instead of failing silently, so "I turned notifications on and nothing
  happens" is diagnosable.
- **What's New shows after onboarding and after an OTA install** — the
  trigger no longer pre-empties on About-window mount.
- **Skipping onboarding** no longer drops the settings you toggled, and the
  Launch-at-login LaunchAgent is now registered / unregistered in sync.
- 24h background update checks no longer re-emit for versions you already
  dismissed.

### Notes

- macOS Gatekeeper may still prompt on the first launch of an OTA-installed
  build until Apple Developer ID signing and notarization land. The update
  flow itself is unchanged.

## [1.0.0-beta.10] - 2026-05-25

### Changed

- **Redesigned About window.** The About window is now a tabbed dialog with
  three tabs: **About** (version, build, system, update check, and a single
  "Check for updates automatically" toggle), **What's New** (release notes for
  the running build, rendered offline), and **Privacy** (summary + link to the
  full privacy statement on the website). The previous separate "Open About…"
  and "Updates" rows in **Settings** are gone — both now live in this one
  place.
- **No more in-window toast.** Clicking "Check for updates" used to fire a
  toast that rendered _inside_ the About window. Update feedback is now an
  inline status row right under the button (up to date / version X.Y.Z is
  available + Install / downloading / error + retry).
- **About auto-opens after an update or on first launch.** When you install an
  in-place update, the next launch opens the About window on the **What's New**
  tab so you can see what changed. A fresh install opens it on the **About**
  tab. After that, it stays out of your way unless you ask for it.

### Added

- **Privacy & trust page** on the website at
  [`/privacy.html`](https://switchboard.azzuwayed.com/privacy.html),
  linked from the new **Privacy** tab in the About dialog and from the website's
  primary nav. The page documents that the app does not collect telemetry, does
  not have a cloud account, and has exactly one outbound network request (the
  update-manifest check, which the new in-About toggle can disable).

### Notes

- macOS Gatekeeper may still prompt on the first launch of an OTA-installed
  build until Apple Developer ID signing and notarization land. The update flow
  itself is unchanged from beta.9 — the new About window just wraps it.

## [1.0.0-beta.9] - 2026-05-25

No user-facing app changes. This release modernizes the entire core stack — Vite 8
(new Rolldown/Oxc bundler), TypeScript 6, ESLint 10, lucide-react 1, plus the
Rust side's `gray_matter` 0.3, `toml` 1.x, `reqwest` 0.13 (now using the
`aws-lc-rs` TLS provider with `rustls-platform-verifier` for system roots), and
`sha2` 0.11. SHA-256 fingerprints on command approvals are byte-identical across
the `sha2` bump, so existing `approvals.json` files on user machines remain
valid and no migration runs. Behavior, UI, and on-disk data are unchanged from
beta.8.

## [1.0.0-beta.8] - 2026-05-25

No user-facing app changes. This release rolls up internal refactors, developer
tooling, and dependency bumps (React 19.2.6, i18next 26, react-markdown 10,
Tailwind 4.3, and patch-level updates across linting and formatting). Behavior,
UI, and on-disk data are unchanged from beta.7.

## [1.0.0-beta.7] - 2026-05-25

### Added

- **New app icon.** Switchboard now uses the switch-cable wordmark across the
  app bundle, installer, and generated platform icons.

### Changed

- **Richer About experience.** The About window now includes public website,
  support, changelog, and trust links; the tray command center also links there.
  The standard macOS "About Switchboard" menu item now opens the same rich
  Switchboard About window.

### Fixed

- **Template health and log commands.** Adding templates now correctly remaps
  health-check and log command IDs when they collide with existing commands, so
  imported templates keep their health and log actions wired to the right
  command.
- **Approval review coverage.** Command-backed health checks and command-backed
  logs now participate in the approval review flow before they execute.
- **Safer backup restores.** Restoring from backup now stops if Switchboard
  cannot create the pre-restore safety backup, avoiding partial or unsafe
  restore attempts.

## [1.0.0-beta.6] - 2026-05-25

No user-facing app changes. This release corrected the beta release pipeline
after the first OTA-capable build and kept the app behavior from beta.5 intact.

## [1.0.0-beta.5] - 2026-05-25

### Changed

- **In-place updates.** The update banner now installs new versions
  directly: click Install and Switchboard downloads the new build,
  verifies its signature, swaps the bundle, and restarts. The previous
  "open the download page" path stays as a fallback. macOS Gatekeeper
  will still prompt you to confirm a freshly-installed build the first
  time you open it, until the app gets Apple Developer ID signing +
  notarization (post-1.0).

  **Note for existing users:** this is the first release that can
  update in place, so v1.0.0-beta.4 installs need to download and
  install this `.dmg` once manually. Every release after this can
  update from the banner.

### Added

- **About panel.** Reachable three ways: the tray menu
  ("About Switchboard"), Settings → About, and the standard macOS app
  menu ("Switchboard → About Switchboard…", which opens Apple's native
  panel). Shows the app version, build SHA + date, your macOS version
  and architecture, the underlying Tauri / React / TypeScript versions,
  and link buttons for GitHub, the issue tracker, the public docs, and
  the MIT license. Includes a "Check for updates" button.
- **Standard macOS menu bar.** Switchboard now registers the usual
  Switchboard / Edit / Window menus so the keyboard shortcuts you
  expect (Cmd-Q, Cmd-H, Cmd-W, undo/redo/cut/copy/paste/select-all,
  minimize/close) work consistently.
- **Snooze the update banner.** A new "Later" dropdown on the banner
  defers the notice for a day, three days, or a week. Snooze is tied
  to a specific version, so a newer release during the snooze window
  still surfaces. Dismissing the banner clears any active snooze.

## [1.0.0-beta.4] - 2026-05-24

### Security

- Tighter input validation on the docs-folder picker. Paths that resolve
  to the filesystem root, your home directory itself, system locations
  (`/System`, `/Library`, `/usr`, etc.), or that try to escape via `..`
  or symlinks are rejected with a clear message. Existing settings are
  unaffected; the validation only fires when you change the list.

## [1.0.0-beta.3] - 2026-05-24

First public release.

### Added

- **Service dashboard.** One place to see every Homebrew service, Docker
  container, launchd agent, HTTP endpoint, and command-backed dev server
  on your machine — with running, degraded, stopped, and unknown states.
- **Risk-aware actions.** Start, stop, restart, update — every command
  is allowlisted and explicitly approved before it runs. Destructive and
  privileged commands require confirmation.
- **Health checks** for Homebrew, Docker, HTTP, and command-managed
  services with live polling.
- **Background observer.** Detects new services, common dev ports,
  resource anomalies, and port conflicts. Standard mode keeps it guided;
  Advanced mode reveals PID, command, cwd, ports, CPU/RSS, and bulk
  controls.
- **Port inspector** with conflict detection, service linking, and a
  create-service-from-port affordance.
- **Live log viewer** for both file-backed and command-backed logs.
- **Markdown docs viewer** for your local runbooks.
- **Template library.** Postgres, MySQL, MongoDB, Redis, Docker Compose,
  Ollama, nginx, and more — reviewed and ready to add in one click.
- **First-run onboarding** that detects what's already running, suggests
  templates, sets up your docs folders, and offers launch-at-login.
- **Settings → Updates.** Toggle automatic update checks, see when the
  app last checked, and manually check now. A non-modal banner shows
  when a new release is available; click through to the download page.
  Detection only — no in-place auto-install yet (waiting on Apple
  Developer ID signing).
- **Settings → Danger zone → Reset all app data.** Restores defaults
  and clears your services, commands, settings, approvals, observer
  state, and activity log. Every file is backed up before deletion so
  you can roll back individual pieces from Settings → Backups.
- **Activity log** with search, filters by service / action / status /
  time, density and follow controls, redaction badges, and JSON export
  for diagnostics.
- **Public website + download page** at
  [switchboard.azzuwayed.com](https://switchboard.azzuwayed.com/)
  with verifiable SHA-256 checksums on every release.
- **Arabic UI** with full RTL support, alongside English. Switch in
  Settings → Language.

### Security

- Command output is bounded and truncated; secret redaction is on by
  default. Opt out in Settings if you want raw output in the activity
  log.

## System requirements

macOS 12 (Monterey) or later on Apple Silicon or Intel Macs.

[1.0.0-beta.7]: https://github.com/azzuwayed/switchboard-website/releases/tag/v1.0.0-beta.7
[1.0.0-beta.6]: https://github.com/azzuwayed/switchboard-website/releases/tag/v1.0.0-beta.6
[1.0.0-beta.5]: https://github.com/azzuwayed/switchboard-website/releases/tag/v1.0.0-beta.5
[1.0.0-beta.4]: https://github.com/azzuwayed/switchboard-website/releases/tag/v1.0.0-beta.4
[1.0.0-beta.3]: https://github.com/azzuwayed/switchboard-website/releases/tag/v1.0.0-beta.3
