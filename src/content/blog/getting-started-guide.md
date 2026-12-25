---
title: Getting started with DataPup
description: Install DataPup, connect to a database, and ask Biscuit your first question.
pubDate: "2024-01-20"
updatedDate: "2026-12-25"
author: sahith-vibudhi
---

DataPup is a free, open source database client. This guide takes you from the download to your first answer. If you have no database at hand, a SQLite file is the easiest way to try it.

## Install DataPup

Download the installer for your system from the [latest release](https://github.com/DataPupOrg/DataPup/releases/latest). The release notes explain the warning your system shows the first time.

To run DataPup from source instead, you need [Git](https://git-scm.com) and [Node.js](https://nodejs.org) 22.12 or newer.

```bash
git clone https://github.com/DataPupOrg/DataPup.git
cd DataPup
npm install
npm run dev
```

The app opens in its own window.

## Connect to a database

Click **New connection** and choose a database type.

- **PostgreSQL, MySQL, MariaDB and ClickHouse** ask for a host, port, database, username and password.
- **SQLite and DuckDB** ask for a file. Click **Browse** to pick it.

Two options are worth knowing:

- **Read-only connection** makes DataPup refuse writes. Turn it on for any database you would hate to change by accident.
- **Save this connection for future use** puts it on the start screen. The password is encrypted with your system's keychain where there is one.

Click **Test Connection** to check the details, then **Connect**.

## Look around

Your tables are in the sidebar. Open one to filter, sort and page through its rows, or edit a cell and apply the change.

To write SQL, type in a query tab and press `Cmd/Ctrl + Enter`. Autocomplete suggests your own tables and columns.

```sql
SELECT status, COUNT(*) AS orders
FROM orders
GROUP BY status
ORDER BY orders DESC;
```

DataPup stops at 100 rows by default and tells you when it does. You can remove the limit from that message. Results export as CSV, JSON or SQL.

The sidebar also keeps your query history and saved queries.

## Ask Biscuit

Biscuit is the assistant in the chat panel. It works with your own key for OpenAI, Claude, Gemini or OpenRouter. Choose a provider, paste the key, and ask something like "Which customers ordered twice last month?"

Biscuit looks up the tables it needs and writes the SQL. Nothing runs until you press **Run**. If a query fails, Biscuit shows the database's error and can suggest a fix.

The provider sees your questions and the names of tables and columns. It sees rows only if you turn on the switch under the message box, which is off by default.

## Shortcuts

| Keys | Action |
| --- | --- |
| `Cmd/Ctrl + Enter` | Run the query |
| `Cmd/Ctrl + S` | Save the query |
| `Cmd/Ctrl + N` | Open a new query tab |
| `Cmd/Ctrl + J` | Show or hide the chat |

## Get help

Ask on [Discord](https://discord.gg/39Jg7sW2), or [open an issue](https://github.com/DataPupOrg/DataPup/issues) if something is broken.
