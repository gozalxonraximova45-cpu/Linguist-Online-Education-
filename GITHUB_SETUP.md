# GitHub Setup Instructions

Your local git repository has been set up successfully! Follow these steps to push your code to GitHub.

## Step 1: Create a New Repository on GitHub

1. Go to [GitHub](https://github.com) and sign in to your account (`gozalxonraximova45-cpu`)
2. Click the "+" icon in the top right corner
3. Select "New repository"
4. Fill in the repository details:
   - **Repository name**: `yozma-nutq-platforma` (or any name you prefer)
   - **Description**: "AI-powered online learning platform for improving English writing skills"
   - **Visibility**: Choose Public or Private
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
5. Click "Create repository"

## Step 2: Connect Local Repository to GitHub

After creating the repository, GitHub will show you commands. Use these commands in your terminal:

### Option A: If you created a repository named `yozma-nutq-platforma`

Run these commands in PowerShell (you're already in the project directory):

```powershell
git remote add origin https://github.com/gozalxonraximova45-cpu/yozma-nutq-platforma.git
git branch -M main
git push -u origin main
```

### Option B: If your repository has a different name

Replace `yozma-nutq-platforma` with your actual repository name in the commands above.

## Step 3: Authenticate (if prompted)

- If GitHub asks for authentication, you may need to use:
  - **Personal Access Token** (recommended) - Create one at: https://github.com/settings/tokens
  - Or use GitHub CLI if you have it installed

## Alternative: Using GitHub CLI (if installed)

If you have GitHub CLI installed, you can create and push in one go:

```powershell
gh repo create yozma-nutq-platforma --public --source=. --remote=origin --push
```

## Troubleshooting

### If you get an authentication error:
1. Create a Personal Access Token:
   - Go to: https://github.com/settings/tokens
   - Click "Generate new token (classic)"
   - Select scopes: `repo` (full control of private repositories)
   - Copy the token
   - Use the token as your password when pushing

### If the branch name is different:
If your default branch is `master` instead of `main`, use:
```powershell
git push -u origin master
```

## Verify

After pushing, visit your repository on GitHub:
`https://github.com/gozalxonraximova45-cpu/yozma-nutq-platforma`

You should see all your files there!

