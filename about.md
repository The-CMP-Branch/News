---
layout: default
title: About
description: "About The CMP Branch: a community-run RISC OS news site, editorial policy, privacy (including comments), and how to suggest news or subscribe."
---

<div class="about-content" markdown="1">

# About The CMP Branch — RISC OS News

This site curates news and updates from the RISC OS community, bringing together announcements, software releases, hardware developments, and community events in one place.

## Editorial Policy

- **Community-focused**: We cover news relevant to RISC OS users, developers, and enthusiasts.
- **Source attribution**: Every article credits its original source with a link where available.
- **Accuracy**: We strive to share accurate information. Spotted a mistake? [Report a correction](https://github.com/The-CMP-Branch/News/issues/new?template=correction.yml).
- **No editorial content**: This is a news aggregation and curation site. Opinion pieces and analysis are attributed to their original authors.

## About RISC OS

RISC OS is a computer operating system originally designed by Acorn Computers Ltd in Cambridge, England. First released in 1987, it was designed to run on the ARM chipset and continues to be developed and used by a dedicated community today.

## Stay Updated

Get new articles as soon as they're published by adding this site to a feed reader, such as Feedly, Inoreader, NetNewsWire, or Thunderbird. It's free and doesn't need an account with us. Copy this address into your reader:

`{{ site.url }}{{ '/feed.xml' | relative_url }}`

Most readers will also find the feed automatically if you give them the site's address.

## Suggest a News Item

Know about something happening in the RISC OS world that we haven't covered? A new release, hardware announcement, show, or community project? Tell us by opening an issue on GitHub:

[Suggest a news item →](https://github.com/The-CMP-Branch/News/issues/new?template=news-suggestion.yml){: .btn}

You don't need to write the article. Just tell us what the news is and link to where it was announced; we'll check the source and write it up. Suggestions should be RISC OS related and come from a public source such as a forum post, mailing list, product page, or press release. It's also worth checking the [open suggestions](https://github.com/The-CMP-Branch/News/issues?q=is%3Aissue+is%3Aopen+label%3Anews-suggestion) first in case someone has beaten you to it.

You'll need a free GitHub account to open an issue.

## Privacy

### Visitor counts

We count page views with [GoatCounter](https://www.goatcounter.com/), which does not use cookies and does not collect personal information. Numbers only — not identities.

### Comments

Some articles may allow comments. Commenting is optional. Reading the site does not require an account.

If you choose to comment, you sign in with **email and password** or **Google** through [Firebase Authentication](https://firebase.google.com/products/auth). We store:

- Your account identifiers (such as email, when you use email sign-in, and a Firebase user id)
- The **display name** you choose (shown next to comments)
- The **text of comments** you post, linked to the article
- Simple **rate-limit counters** so one account cannot flood the site

Comments are **moderated** before they appear publicly. Moderation may use automated tools; unclear cases can be held for a human. Site maintainers may also approve, reject, or remove any comment if automated moderation gets it wrong. A removed comment remains as a placeholder that says “This comment has been removed.” Removing a comment deletes its text. We do not sell comment or account data.

Abuse prevention may use Firebase **App Check** with Google reCAPTCHA Enterprise (Fraud Defense). That checks that requests come from a real browser on this site. We do not use it to build advertising profiles.

Published comments are public on the article page. Limited Markdown (for example emphasis, lists, links, and code) may be used in comment text; it is sanitized before display.

### Delete your comment account

1. Open any article that shows the comments section and sign in.
2. Open **Account** (person icon).
3. Under **Delete account**, type `delete` to confirm.
4. Email accounts must enter their current password. Google accounts confirm with a Google sign-in prompt.
5. Choose **Delete my account**.

That removes your sign-in account and profile. If an account has been blocked from commenting, the profile record is kept so the block stays in place. Rate-limit counters are kept because they contain no personal data. **Comments you already posted stay on the site** with the display name they were published under. To remove a specific comment you wrote, use **Delete** on that comment while signed in (before you delete the account). A published comment has its text cleared, and readers see “This comment has been removed.” A comment that was never published is deleted completely.

For other privacy questions, open an issue on our [GitHub repository](https://github.com/The-CMP-Branch/News).

## Contact

This site is maintained by The CMP Branch organization. For questions or concerns, please open an issue on our [GitHub repository](https://github.com/The-CMP-Branch/News).

</div>
