# Pointing maxrobertscounseling.com at the new website

About 10 minutes. You're changing where the *website* part of your domain points. **Your email is not affected** as long as you leave the Google Workspace records alone.

## 1. Open your domain's DNS settings

1. Go to [domains.squarespace.com](https://domains.squarespace.com) and sign in with your `max@maxrobertscounseling.com` Google account. (Or, from [admin.google.com](https://admin.google.com): **Account → Domains → Manage domains**, then follow the link to manage the domain at Squarespace.)
2. Click **maxrobertscounseling.com**, then **DNS** (sometimes labeled **DNS Settings**).

You'll see the records grouped into sections.

## 2. Leave these alone

- Anything in a **Google Workspace** section.
- Any record of type **MX**.
- Any **TXT** record containing `v=spf1` or `v=DKIM1`.
- Any record whose host starts with `google._domainkey`.

These keep your email working.

## 3. Delete the old website records

Delete the **Squarespace Defaults** section (there's a trash icon for the whole section). It contains:

| Host | Type | Data |
|------|------|------|
| @ | A | 198.185.159.144 (and three similar addresses) |
| www | CNAME | ext-sq.squarespace.com |

If they aren't grouped in a section, delete those individual records instead.

## 4. Add the new records

Under **Custom records**, add each of these:

| Host | Type | Data |
|------|------|------|
| @ | A | 185.199.108.153 |
| @ | A | 185.199.109.153 |
| @ | A | 185.199.110.153 |
| @ | A | 185.199.111.153 |
| @ | AAAA | 2606:50c0:8000::153 |
| @ | AAAA | 2606:50c0:8001::153 |
| @ | AAAA | 2606:50c0:8002::153 |
| @ | AAAA | 2606:50c0:8003::153 |
| www | CNAME | samgqroberts.github.io |
| `_github-pages-challenge-samgqroberts` | TXT | `130ab31e731d4e6b77511f9aebf97d` |

The four A rows aren't duplicates: look closely and the third number differs (108, 109, 110, 111). The four AAAA rows differ the same way (8000 through 8003). They're GitHub's four servers, so add all of them, one record per row.

Leave TTL at its default.

## 5. Tell Sam

Text Sam once it's saved. The new site usually shows up within an hour, but it can take up to a day. Your email keeps working throughout.
