# GitHub Repository Setup Guide

## Step-by-Step Instructions

### 1. Create a GitHub Repository

1. Go to [github.com](https://github.com) and log in to your account
2. Click the **+** icon in the top-right corner
3. Select **New repository**
4. Fill in the details:
   - **Repository name:** `khad_frontend` (or your preferred name)
   - **Description:** KHAD - E-commerce platform for agricultural products
   - **Visibility:** Choose `Public` or `Private`
   - **Initialize repository:** Leave unchecked (we already have local repo)
5. Click **Create repository**

### 2. Add Remote and Push Code

After creating the repository on GitHub, you'll see push commands. Run these in your terminal:

```bash
# Navigate to project directory
cd d:\tausif-shop\khad_frontend

# Add the remote repository
git remote add origin https://github.com/YOUR_USERNAME/khad_frontend.git

# Rename branch to main (optional but recommended)
git branch -M main

# Stage all changes
git add .

# Create initial commit
git commit -m "Initial commit: Basic website structure with Header, Footer, Home page, and Product listing"

# Push to GitHub
git push -u origin main
```

### 3. Configure Repository Settings

1. Go to your repository on GitHub
2. Click **Settings** tab
3. Configure:
   - **Repository name and description**
   - **Topics:** Add `nextjs`, `ecommerce`, `agricultural-products`
   - **Visibility:** Set privacy level
   - **Default branch:** Set to `main`

### 4. Add a License

1. In repository settings, find **License**
2. Choose an appropriate license (MIT is popular for open-source projects)
3. Click **Choose a license**

### 5. Enable GitHub Features

In **Settings**:
- ✅ **Issues** - Enable for bug reports and feature requests
- ✅ **Discussions** - Enable for community discussions
- ✅ **Projects** - Enable for project management
- ✅ **Wiki** - Optional, for documentation

### 6. Set Up Branch Protection (Optional)

In **Settings** → **Branches**:
1. Click **Add rule**
2. Set branch name pattern to `main`
3. Check:
   - ✅ Require pull request reviews
   - ✅ Require status checks to pass
   - ✅ Require branches to be up to date
4. Save changes

## Git Workflow

### Creating a New Branch

```bash
# Create and switch to new branch
git checkout -b feature/your-feature-name

# Make changes and commit
git add .
git commit -m "feat: describe your changes"

# Push branch to GitHub
git push origin feature/your-feature-name
```

### Creating a Pull Request

1. Go to GitHub repository
2. You'll see a prompt to create a Pull Request for your new branch
3. Click **Compare & pull request**
4. Fill in:
   - **Title:** Brief description
   - **Description:** Detailed changes and why
   - **Reviewers:** Assign team members if applicable
5. Click **Create pull request**

### Merging to Main

1. Once PR is reviewed and approved
2. Click **Merge pull request**
3. Choose merge strategy:
   - **Create a merge commit** - Keeps full history
   - **Squash and merge** - Cleaner history
   - **Rebase and merge** - Linear history
4. Delete the branch after merging

## Useful GitHub Links

- **Repository:** `https://github.com/YOUR_USERNAME/khad_frontend`
- **Issues:** `https://github.com/YOUR_USERNAME/khad_frontend/issues`
- **Pull Requests:** `https://github.com/YOUR_USERNAME/khad_frontend/pulls`
- **Settings:** `https://github.com/YOUR_USERNAME/khad_frontend/settings`

## Common Git Commands

```bash
# Check status
git status

# View commit history
git log --oneline

# Check remote URL
git remote -v

# Update local repository
git pull origin main

# Undo last commit (keep changes)
git reset --soft HEAD~1

# View differences
git diff

# Stash changes temporarily
git stash
```

## Troubleshooting

### Authentication Error
```bash
# Update remote URL with PAT (Personal Access Token)
git remote set-url origin https://YOUR_USERNAME:YOUR_TOKEN@github.com/YOUR_USERNAME/khad_frontend.git
```

### Branch Already Exists
```bash
# Delete local branch
git branch -d feature-name

# Delete remote branch
git push origin --delete feature-name
```

### Merge Conflicts
```bash
# View conflicts
git diff

# Resolve conflicts manually in editor, then:
git add .
git commit -m "Resolve merge conflicts"
git push
```

## Next Steps

1. ✅ Create GitHub repository
2. ✅ Push initial code
3. ⬜ Invite team members to collaborate
4. ⬜ Set up CI/CD pipeline (GitHub Actions)
5. ⬜ Configure automatic deployments
6. ⬜ Set up issue templates
7. ⬜ Create project board for task management

## Resources

- [GitHub Documentation](https://docs.github.com)
- [Git Cheat Sheet](https://github.github.com/training-kit/downloads/github-git-cheat-sheet.pdf)
- [GitHub Actions](https://github.com/features/actions)
- [GitHub Pages](https://pages.github.com) - For hosting documentation
