# Issue Inspector

Next.js + React app for inspecting and managing issues. JavaScript, Tailwind CSS, and App Router.

## Dependency managers

- **Next.js / React:** **npm** (or pnpm/yarn). Run `npm install`, `npm run dev`, etc.
- **Python tooling (uv):** This repo includes a `pyproject.toml` so you can use [uv](https://docs.astral.sh/uv/) for any Python scripts or backend code: `uv sync`, `uv add <package>`, `uv run python script.py`. uv does not manage Node.js dependencies; the Next.js app is managed by npm.

## Setup

```bash
cd issue-inspector
npm install
```

## Scripts

| Command     | Description                  |
|------------|------------------------------|
| `npm run dev`   | Start dev server (Turbopack) |
| `npm run build` | Production build             |
| `npm run start` | Start production server     |
| `npm run lint`  | Run ESLint                   |

## Stack

- **Next.js** (App Router)
- **React 19**
- **JavaScript** (JSX)
- **Tailwind CSS v4**

## Add this repo to GitHub

1. **Create the repository on GitHub** (one-time):
   - Open: **[Create new repo (issue-inspector)](https://github.com/new?name=issue-inspector&description=Issue+Inspector+Next.js+app)**  
   - Owner: **rubalwanchoo**  
   - Leave "Add a README" **unchecked** (you already have one locally).  
   - Click **Create repository**.

2. **Push your local code** from the project root:

```bash
cd c:\Code\cursor_rw\AlticeUSA\Python\issue-inspector
git remote remove origin 2>nul
git remote add origin https://github.com/rubalwanchoo/issue-inspector.git
git add .
git commit -m "Initial commit: Issue Inspector"   # if you have uncommitted changes
git branch -M main
git push -u origin main
```

If GitHub already has commits (e.g. README) and you want **your local code** to replace it:

```bash
git push -u origin main --force
```

Use your GitHub **username** and a **Personal Access Token** (not your password) when prompted. Repo URL: **https://github.com/rubalwanchoo/issue-inspector**
