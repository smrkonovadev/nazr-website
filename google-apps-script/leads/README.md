# NAZR leads Sheet: setup and daily use

The website saves footer and homepage pop-up sign-ups, business enquiries and resource requests into a private Google Sheet.
This folder holds the script that runs inside that Sheet ([Code.gs](Code.gs)).

## Set it up (once)

Use a NAZR company Google account, not a personal one.

1. Create a new Google Sheet and name it **NAZR Leads**.
2. In the Sheet, open **Extensions > Apps Script**.
3. Delete the code shown there, paste in everything from `Code.gs`, and save.
4. In the toolbar, choose **setup** in the function list and press **Run**.
5. Google asks for permission. Choose the NAZR account. If it says the app isn't verified, choose
   **Advanced**, then continue. This is your own script, used only in this Sheet.
6. Go back to the Sheet: it now has Dashboard, Contacts, B2C Captures, B2B Leads and Consent Events tabs.
   You can delete the empty first tab.
7. In Apps Script, open **Project Settings** (gear icon) and find **Script Properties**. Copy the value of
   `LEADS_SECRET`. Treat it like a password.
8. Choose **Deploy > New deployment**, type **Web app**, with:
   - Execute as: **Me**
   - Who has access: **Anyone**
9. Press **Deploy** and copy the web app URL. It ends in `/exec`.
10. In Vercel, open **Project > Settings > Environment Variables** and add for **Production**:
    - `LEADS_SHEET_URL`: the web app URL
    - `LEADS_SHEET_SECRET`: the secret from step 7

"Anyone" lets the website reach the script. The script refuses every request without the secret, and it can
only add leads, never show them.

**Make a second Sheet for testing.** Repeat the steps with a Sheet named **NAZR Leads TEST**, and use its two
values for **Preview** in Vercel and in `.env.local`. Test entries then never reach the real Sheet.

## Keep it private

- In **Share**, keep General access on **Restricted** and add only the people who need it.
- Never paste the secret in chat, email or code. To change it, edit it in Script Properties and in Vercel,
  then redeploy the website.

## Daily use

- **B2B Leads:** the team fills in `stage`, `owner`, `next_follow_up` and `designation`. Enquiries that want to
  start within a month are marked **High**.
- **`team_alert` says FAILED:** nobody was emailed about that lead, so follow it up from the Sheet.
- **Contacts, `identity_conflict`:** `CONFLICT` means the email and phone belong to two different contacts.
  `CHECK` means a known contact used different details. Review it, then clear the cell.
- **Someone wants to stop messages:** use the menu **NAZR > Record an opt-out**. Don't edit the yes/no by hand,
  because the menu also records when it happened.
- Columns can be moved and new ones added. Don't rename the existing headers.

## Delete a person's data

1. Find the person in **Contacts** and copy their `nazr_user_id`.
2. Delete their rows in **B2C Captures**, **B2B Leads** and **Consent Events**, then in **Contacts**.
3. Older copies stay in the Sheet's version history. If everything must go, ask whoever handles privacy at NAZR.

NAZR still needs to decide how long to keep leads.

## Changing the script later

Paste the new code, save, then **Deploy > Manage deployments > Edit > Version: New version > Deploy**. This
keeps the same URL. A "New deployment" would make a new URL.

## Limits

This is a simple first version. Each save reads the whole tab, so once it feels slow (as a rough guide, past
10,000 rows), move the leads to a proper database.
