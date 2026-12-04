# Invyte take-home: Full-stack Product Engineer

Thanks for taking the time to do this. It should take about **4–6 hours**, and you have **5 days** from the moment you pressed Start.

## The problem

Recruiters on Invyte often share a shortlist with a hiring manager who doesn't have an Invyte account. Build that flow in this app.

1. **Share.** On the board, a recruiter picks candidates and creates a share link with an expiry date.
2. **Review.** The hiring manager opens the link without signing in. They see each shared candidate with their **contact details hidden** (no email, no phone), and leave **Yes**, **No** or **Maybe** with a short note on each.
3. **Follow up.** The recruiter sees that feedback on the board and can **revoke** the link at any time.

Then there's one more part:

4. **Review a pull request.** This repo has an open pull request written by an AI agent. Review it as you would a teammate's: leave comments on what's wrong, what's fine, and what you'd change. Put your review in `REVIEW.md`, or comment on the pull request in your own fork.

## What's here

- A small Next.js and TypeScript app (`app/`) that lists 12 candidates for one role.
- `lib/candidates.ts` holds the data in memory. Swap in any storage you like.
- `lib/session.ts` treats the app as signed in as one recruiter. Building sign-in is out of scope.
- One example test (`tests/`), run with `npm test`.

```bash
npm install
npm run dev      # http://localhost:3000
npm test
```

You can change anything: add libraries, restructure folders, replace the storage. Explain your choices in your write-up.

## Use AI

We expect you to use AI coding tools: Claude Code, Codex, Cursor, Copilot, whatever you like. We want to see how you direct them and how you check what they produce, so keep your session log.

## What to hand in

In Invyte, on the take-home step:

1. **Code repo:** a link to your repository, public or shared with us.
2. **Demo:** a 3–5 minute screen recording of the whole flow.
3. **Write-up:** a short document covering your decisions, the trade-offs, what you left out, and what you'd do next.
4. **AI session log:** exported from the tool you used.

## How we review it

| Area | What we look for |
| --- | --- |
| The flow works | Share, review and revoke work end to end, including loading, empty, error and expired states. |
| What a link holder can see | A share link never exposes contact details, and only the recruiter can revoke a link or see the feedback. |
| Code and data | A clear data model and API, code that's easy to follow, and tests that would catch a real bug. |
| Product sense | The screens are simple to use for a busy recruiter and a hiring manager on a phone. |
| Pull request review | You spot the real problems in the agent's pull request and explain why they matter. |
| Working with AI | Your session log and write-up show you steering the tools and catching their mistakes. |

Shortlisted candidates walk us through their work in person, in Hyderabad.
