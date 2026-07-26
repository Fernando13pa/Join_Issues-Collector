# Join — Kanban Task Manager with AI Issue Collector

A vanilla JavaScript task management web application with real-time Firebase sync, extended with an AI-powered email-to-ticket automation built on n8n. Organize tasks across a drag-and-drop Kanban board, manage contacts, track progress via a summary dashboard, and let stakeholders submit feature requests and bug reports by email — automatically analyzed, categorized, prioritized, and added to the board as tickets.

---

## Features

- **Authentication** — Register, log in, or try the app as a guest
- **Summary Dashboard** — At-a-glance KPIs: open tasks, urgent items, and upcoming deadlines
- **Kanban Board** — Drag-and-drop cards across five columns: *Triage*, *To Do*, *In Progress*, *Awaiting Feedback*, *Done*
- **Task Management** — Create tasks with title, description, priority, due date, assigned contacts, and subtasks
- **Contacts** — Add and manage contacts for task assignment
- **Search** — Filter tasks on the board in real time
- **Responsive** — Works on desktop and mobile
- **AI Issue Collector** — Stakeholders submit requests by email (or via a `mailto:` link on the landing page); an n8n workflow uses Google Gemini to extract title, category, priority, and deadline, then creates a ticket in the *Triage* column
- **Status-change notifications** — When a ticket created via the Issue Collector moves to a different column, the original requester gets an automatic email (separate n8n workflow, polling every 5 minutes)
- **Daily request throttling** — Email-based ticket creation is capped at 10 per day as a cost safeguard; once the limit is reached, further emails get a polite auto-reply instead of an AI-generated ticket

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | HTML5, CSS3, Vanilla JavaScript (ES6+) |
| Database | Firebase Realtime Database (REST API) |
| Auth | Custom auth via Firebase |
| Automation | n8n (workflows exported as JSON in [`n8n/`](n8n/)) |
| AI | Google Gemini (via n8n's LangChain nodes) |
| Build | None — served as static files |

---

## AI Issue Collector — How It Works

Two n8n workflows power the automation (exported as JSON under [`n8n/`](n8n/); import them into your own n8n instance and reconnect the Gmail/Firebase credentials):

1. **`Join-Issues-Collector.json`** — Triggered by a Gmail inbox. On each new email it:
   - Checks the day's request count against the 10/day limit (Firebase `emailQuota/{date}`); if exceeded, sends an "we've hit today's limit" auto-reply and skips ticket creation.
   - Sends the email content to Google Gemini to extract a title, category, priority, and due date.
   - Creates a ticket in Firebase with `status: "triage"`, tagging the sender as the external requester.
   - Replies to the sender confirming the ticket was created (or, on any processing error, a generic "we received your message and will follow up" reply — so failures never leak technical details to stakeholders).
   - Moves the processed email into the `erledigt` (done) Gmail label on success, or `zu bearbeiten` (needs review) on error, and excludes both labels from future polling to avoid reprocessing.

2. **`Join - Status Notifier.json`** — Runs on a 5-minute schedule. It reads all tickets from Firebase, compares each email-sourced ticket's current `status` against the `lastNotifiedStatus` it recorded last time, and — only when the two differ — emails the original requester that their ticket moved, then updates `lastNotifiedStatus` to match.

### Demo Walkthrough

1. Open `index.html` → **Create request** to reach the stakeholder landing page, which explains the process and the daily 10-request limit.
2. Click **Create Email Request** — this opens a pre-filled `mailto:` draft in your own email client, addressed to the collector inbox. Send it.
3. Within ~1 minute, the Gmail Trigger picks up the email; refresh the Kanban board (`html/pages/board.html`) — a new ticket appears in the **Triage** column with an AI-generated title, category, priority, and a "this ticket was AI-generated" note in the description.
4. Drag the new ticket to another column (e.g. *To Do*). Within 5 minutes, the original requester's inbox receives a status-change notification email.
5. Submitting more than 10 requests in one day triggers the daily-limit auto-reply instead of a new AI ticket.

---

## Project Structure

```
024_Join/
├── index.html              # Entry point (login page)
├── assets/
│   ├── img/                # SVG icons and branding
│   └── fonts/              # Custom fonts
├── css/
│   ├── core/               # CSS variables and base styles
│   ├── pages/              # Page-specific styles
│   └── components/         # Reusable component styles
├── html/
│   ├── pages/              # App pages (board, contacts, summary, ...)
│   └── components/         # Shared HTML snippets
└── js/
    ├── core/               # Firebase service, constants, utilities
    ├── features/           # Feature modules (auth, board, add-task, contacts, summary)
    ├── components/         # Reusable JS components (toast, overlays, ...)
    └── templates/          # Template rendering helpers
```

---

## Getting Started

No build step required. Open the project directly in a browser or serve it with a local static server.

**Option A — VS Code Live Server**

1. Install the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension
2. Right-click `index.html` → *Open with Live Server*

**Option B — Python**

```bash
python -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

---

## Firebase Configuration

The Firebase project URL and API key are defined in [js/core/constants.js](js/core/constants.js). Replace the values there if you want to point the app at your own Firebase project.

---

## Architecture Notes

- **No framework, no bundler** — plain ES6 modules loaded via `<script type="module">`
- **Service layer** — All Firebase REST calls are abstracted in `firebase-service.js` (`UserService`, `TaskService`, `ContactService`)
- **Feature modules** — Each feature (auth, board, contacts, etc.) is self-contained under `js/features/`
- **Local storage** — Used for session state between page navigations

---

## License

This project is for educational purposes.
