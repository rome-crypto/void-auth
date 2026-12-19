# VOID sign-in

The audience is a learner comparing the same local-only form in vanilla JavaScript, TypeScript and React. The primary task is to enter demo credentials, see a validation or authentication result and optionally remember the email.

| Reference | Applied | Left out |
| --- | --- | --- |
| [GitHub](https://github.com/login) | Visible field labels, compact sequential form, and a distinct focus ring on both sizes. | GitHub branding, real account links and footer navigation. |
| [Stripe Dashboard](https://dashboard.stripe.com/login) | Put the email/password form before alternative options and keep remembering the email an explicit choice. | Gradient backdrop, Stripe branding and account management. |
| [Linear](https://linear.app/login) | Explain the availability of a sign-in method in context. The screen was visible with a regional availability notice; no sign-in was attempted. | Rounded provider pills, unavailable identity paths and Linear branding. |
| [Vercel](https://vercel.com/login) | A ruled separation before provider options; keep the main action easy to find on a phone. | Brand marks, commercial account actions and real OAuth endpoints. |

Use the look of a small access terminal: aubergine ink (`#38242e`), chalk paper (`#faf6f4`), dusty paper edge (`#ece2df`) and a deep berry action color (`#713b50`). Use system sans for Cyrillic labels (14–16 px) and a bold 28–36 px heading. Desktop aligns the demo instructions beside a 400 px form; mobile places the instructions above it. Use 4/8/12/16/24/32 px spacing, 44 px controls, 4 px corners and no elevation or ambient motion. Provide focus outlines, inline field errors, loading and success feedback, and a short explanation for provider examples. The same stylesheet serves all three implementations.
