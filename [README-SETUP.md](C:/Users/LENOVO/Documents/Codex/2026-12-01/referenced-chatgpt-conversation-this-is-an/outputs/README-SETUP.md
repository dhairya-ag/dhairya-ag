# Profile README setup

## 1. Create the profile repository

Create a **public** GitHub repository named exactly after your GitHub username. Copy `README.md` into its root. Copy `.github/workflows/snake.yml` into the matching path in that repository.

## 2. Replace these placeholders

Search both files for `YOUR_` and replace each value:

- `YOUR_GITHUB_USERNAME` — your GitHub username; used in the stats cards, profile links, visitor counter, snake image, and workflow.
- `YOUR_NAME` — your display name in the top typing animation.
- `YOUR_LEETCODE_USERNAME` — your LeetCode handle.
- `YOUR_CODECHEF_USERNAME` — your CodeChef handle.
- `YOUR_HACKERRANK_USERNAME` — your HackerRank handle.
- `YOUR_GFG_USERNAME` — your GeeksforGeeks handle.
- `YOUR_TODO_REPO` — the actual repository name for your Java To-Do List.
- `YOUR_MESS_BILLING_REPO` — the actual repository name for Hostel Mess & Billing Management System.
- `YOUR_LINKEDIN_URL` — your full LinkedIn profile URL. The badge is optional; delete its line if you do not want it.

The README uses known facts supplied for the profile: B.Tech CSE (AIML) at Galgotias University, Java, C, Python, MySQL, Swift/iOS, Git/GitHub, the two named projects, and 400+ coding problems. Edit any of those details if they need updating. The platform badges are also optional if you do not have an account on a platform.

## 3. Enable the contribution snake

1. In your profile repository, open **Settings → Actions → General → Workflow permissions**.
2. Select **Read and write permissions** and save.
3. Add `.github/workflows/snake.yml` to the repository's default branch. In the workflow, change `main` under `push.branches` if your default branch has a different name.
4. Open the **Actions** tab, select **Generate contribution snake**, then choose **Run workflow** for the first run.
5. The workflow generates light and dark SVGs and publishes them to an `output` branch. The profile README reads those files from that branch. It also runs once daily and after pushes to the default branch.

If GitHub blocks the workflow, check the run log and confirm the workflow permissions are set to read and write. The first run creates the `output` branch.

## 4. Integrations used

- **Typing animation:** `readme-typing-svg.demolab.com` renders the animated SVG from the text in its URL.
- **GitHub stats and language cards:** `github-readme-stats.vercel.app` generates the cards from the GitHub username.
- **LeetCode stats:** `leetcard.jacoblin.cool` generates a card from the LeetCode handle.
- **Contribution snake:** `Platane/snk` generates the SVG; `peaceiris/actions-gh-pages` publishes it to the profile repository's `output` branch.
- **Animated tech stack:** typing SVG rotates through the listed technologies; Skill Icons provides the accompanying technology icons.
- **Visitor counter:** `komarev.com/ghpvc` serves the profile-view badge.
- **Project cards:** these are README-native linked cards, so they need the actual public project repository names and do not depend on a card service.

The external card and badge services are third-party hosted integrations. If one is temporarily unavailable, the rest of the README continues to work.

