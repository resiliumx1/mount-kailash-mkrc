# Connect This Folder to GitHub, Then to Lovable

Your folder is now a **Git repository** (initialized with a `.gitignore`). Follow these steps to push it to GitHub and connect it to Lovable.

---

## Step 1: Set your Git identity (one-time, if not already set)

In a terminal, run (use your real name and GitHub email):

```bash
git config --global user.email "your-email@example.com"
git config --global user.name "Your Name"
```

Or, to set only for this repo:

```bash
cd "c:\Users\yannick\cursor proj"
git config user.email "your-email@example.com"
git config user.name "Your Name"
```

---

## Step 2: Create the initial commit (if you haven’t yet)

From your project folder:

```bash
cd "c:\Users\yannick\cursor proj"
git add -A
git status
git commit -m "Initial commit: MKRC pages, Lovable prompt, assets, and project files"
```

---

## Step 3: Create a new repo on GitHub

1. Go to **https://github.com/new**
2. **Repository name:** e.g. `mkrc-website` or `cursor-proj` (your choice)
3. **Description:** optional (e.g. “Mount Kailash Rejuvenation Centre – The Answer & Webinars”)
4. Choose **Public**
5. **Do not** check “Add a README”, “Add .gitignore”, or “Choose a license” (you already have files)
6. Click **Create repository**

---

## Step 4: Push this folder to the new repo

GitHub will show commands. Use these (replace `YOUR_USERNAME` and `YOUR_REPO` with your GitHub username and repo name):

```bash
cd "c:\Users\yannick\cursor proj"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main
```

If GitHub suggests `master` instead of `main`, you can use:

```bash
git push -u origin master
```

If it asks for login, use your GitHub username and a **Personal Access Token** (not your password):  
**GitHub → Settings → Developer settings → Personal access tokens → Generate new token** (with `repo` scope).

---

## Step 5: Connect the repo to Lovable

1. Open your **Lovable** project (or create one).
2. Go to **Settings** (gear icon).
3. Open **Connectors** (or **Integrations**).
4. Find **GitHub** and click **Connect** (or **Add connector**).
5. Authorize Lovable to access your GitHub account when prompted.
6. Choose the repository you just pushed (e.g. `mkrc-website`).
7. Select the **branch** (e.g. `main`).
8. If Lovable asks for a **root directory**, leave blank if your MKRC files are at the repo root; otherwise enter the subfolder (e.g. `mkrc`).
9. Save. Lovable will sync and you can import or reference the codebase from the repo.

---

## Optional: Push only the MKRC files to a separate repo

If you prefer a **small repo** with only the MKRC-related files:

1. Create a new folder, e.g. `mkrc-lovable`, and copy into it:
   - `the-answer.html`
   - `webinars.html`
   - `LOVABLE-MKRC-PROMPT.md`
   - Any assets or docs you want (e.g. `MOUNT-KAILASH-README.md`)
2. In that folder run:  
   `git init` → `git add -A` → `git commit -m "MKRC pages and Lovable prompt"`
3. Create a **new** GitHub repo and push that folder (as in Steps 3–4).
4. Connect **that** repo to Lovable (Step 5).

---

## Troubleshooting

- **“Permission denied” or “Authentication failed”**  
  Use a GitHub **Personal Access Token** instead of your password when pushing.

- **“Support for password authentication was removed”**  
  Same as above: create a token at GitHub → Settings → Developer settings → Personal access tokens.

- **Lovable doesn’t see my files**  
  Check the selected branch and root directory in Lovable’s GitHub connector settings.

- **Nested repo `select-start-gaming-github`**  
  It’s in `.gitignore` and was removed from the commit; the rest of the folder is tracked. To add it as a proper submodule later:  
  `git submodule add <repo-url> select-start-gaming-github`
