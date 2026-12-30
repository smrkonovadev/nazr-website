/**
 * NAZR leads: saves website sign-ups and business enquiries into this private workbook.
 * Setup steps are in README.md next to this file. Run setup() once before deploying.
 *
 * The website posts JSON here with a shared secret. Contacts are kept once per person; every enquiry and
 * every permission is its own row. Columns are found by their header, so they can be moved, but not renamed.
 */

const TABS = {
  contacts: {
    name: 'Contacts',
    columns: ['nazr_user_id', 'created_at', 'updated_at', 'name', 'normalised_email', 'phone_e164', 'email_status', 'phone_status',
      'email_marketing', 'whatsapp_marketing', 'identity_conflict', 'shopify_customer_id', 'interakt_ref'],
  },
  captures: {
    name: 'B2C Captures',
    columns: ['capture_id', 'nazr_user_id', 'submitted_at', 'form_id', 'source_page', 'channel', 'interest',
      'utm_source', 'utm_medium', 'utm_campaign', 'verification_status'],
  },
  leads: {
    name: 'B2B Leads',
    columns: ['lead_id', 'contact_id', 'submitted_at', 'form_id', 'stage', 'priority', 'owner', 'next_follow_up', 'team_alert',
      'name', 'organisation', 'category', 'designation', 'email', 'phone', 'whatsapp_ok', 'city', 'headcount', 'timeframe',
      'interests', 'enquiry', 'case_study_id', 'source_page', 'utm_source', 'utm_medium', 'utm_campaign'],
  },
  consents: {
    name: 'Consent Events',
    columns: ['event_id', 'contact_id', 'timestamp', 'channel', 'address', 'purpose', 'state', 'notice_version', 'notice_text',
      'capture_id', 'origin'],
  },
};

const STAGES = ['New', 'Verified', 'Contacted', 'Meeting', 'Proposal', 'Pilot/Negotiation', 'Won', 'Lost'];
const DATE_COLUMNS = ['created_at', 'updated_at', 'submitted_at', 'timestamp', 'next_follow_up'];
const WIDE_COLUMNS = { normalised_email: 240, email: 240, address: 240, organisation: 220, interests: 260, enquiry: 360, notice_text: 360, identity_conflict: 300 };
const CONFLICT = 'CONFLICT: ';
const CHECK = 'CHECK: ';

/* ---------- Website requests ---------- */

function doPost(e) {
  let data;
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    return reply({ ok: false, error: 'bad_request' });
  }

  const secret = PropertiesService.getScriptProperties().getProperty('LEADS_SECRET');
  if (!secret || !data || data.secret !== secret) return reply({ ok: false, error: 'unauthorised' });

  // One request at a time, so two submissions can't create the same contact twice.
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(12000)) return reply({ ok: false, error: 'busy' });
  try {
    const result = data.action === 'alert_failed' ? markAlertFailed(data) : saveSubmission(data);
    SpreadsheetApp.flush();
    return reply(result);
  } catch (err) {
    console.error('Lead not saved: ' + err);
    return reply({ ok: false, error: 'save_failed' });
  } finally {
    lock.releaseLock();
  }
}

function reply(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}

function saveSubmission(data) {
  const id = String(data.submission_id || '');
  if (!id || (data.kind !== 'b2c' && data.kind !== 'b2b')) return { ok: false, error: 'bad_request' };

  const isLead = data.kind === 'b2b';
  // All reading comes before any writing: switching between the two is what makes Sheets slow.
  const target = openTab(isLead ? TABS.leads : TABS.captures);
  const idColumn = isLead ? 'lead_id' : 'capture_id';
  // The same submission sent again (a retry) is confirmed, not saved twice.
  if (target.rows.some((row) => row[idColumn] === id)) return { ok: true, id: id, duplicate: true };

  const now = new Date();
  const contacts = openTab(TABS.contacts);
  const events = openTab(TABS.consents);
  const contact = resolveContact(contacts, data.contact || {}, id, now);
  const consents = data.consents || [];

  // Someone already on the list who joins again keeps their one entry. If this very submission is what put
  // them on the list, an earlier try stopped half way, so carry on and finish it.
  const alreadyJoined = !isLead && consents.length > 0 && consents.every((c) => isOptedIn(contact, c)) &&
    !events.rows.some((row) => row.capture_id === id);
  if (alreadyJoined) return { ok: true, id: id, duplicate: true };

  consents.forEach((c) => recordConsent(contacts, events, contact, c, id, data.form_id, now));

  // Saved last: if anything above failed, the retry starts again and finishes the job.
  const source = data.source || {};
  const shared = {
    submitted_at: now, form_id: data.form_id, source_page: source.page,
    utm_source: source.utm_source, utm_medium: source.utm_medium, utm_campaign: source.utm_campaign,
  };
  if (isLead) {
    append(target, Object.assign({ lead_id: id, contact_id: contact.nazr_user_id, stage: 'New' }, data.lead, shared));
  } else {
    append(target, Object.assign({
      capture_id: id, nazr_user_id: contact.nazr_user_id, channel: consents.map((c) => c.channel).join(', '),
      interest: data.interest, verification_status: 'unverified',
    }, shared));
  }
  return { ok: true, id: id, duplicate: false };
}

function markAlertFailed(data) {
  const leads = openTab(TABS.leads);
  const lead = leads.rows.find((row) => row.lead_id === data.submission_id);
  if (!lead) return { ok: false, error: 'not_found' };
  update(leads, lead, { team_alert: 'FAILED' });
  return { ok: true };
}

/* ---------- Contacts and permissions ---------- */

/** Finds or creates the person. Two people's records are never merged: clashes are marked for the team. */
function resolveContact(contacts, details, submissionId, now) {
  const email = String(details.email || '');
  const phone = String(details.phone || '');
  const settled = contacts.rows.filter((row) => row.identity_conflict.indexOf(CONFLICT) !== 0);
  const byEmail = email ? settled.find((row) => row.normalised_email === email) : null;
  const byPhone = phone ? settled.find((row) => row.phone_e164 === phone) : null;

  if (byEmail && byPhone && byEmail !== byPhone) {
    const known = contacts.rows.find((row) =>
      row.identity_conflict.indexOf(CONFLICT) === 0 && row.normalised_email === email && row.phone_e164 === phone);
    return known || createContact(contacts, details, now,
      CONFLICT + 'email belongs to ' + byEmail.nazr_user_id + ', phone belongs to ' + byPhone.nazr_user_id);
  }

  const match = byEmail || byPhone;
  if (!match) return createContact(contacts, details, now, '');

  const changes = { updated_at: now };
  if (!match.name && details.name) changes.name = details.name;
  if (!match.normalised_email && email) { changes.normalised_email = email; changes.email_status = 'unverified'; }
  if (!match.phone_e164 && phone) { changes.phone_e164 = phone; changes.phone_status = 'unverified'; }
  const differs = (match.normalised_email && email && match.normalised_email !== email) ||
    (match.phone_e164 && phone && match.phone_e164 !== phone);
  if (differs && !match.identity_conflict) changes.identity_conflict = CHECK + 'different contact details in ' + submissionId;
  update(contacts, match, changes);
  return match;
}

function createContact(contacts, details, now, conflict) {
  return append(contacts, {
    nazr_user_id: 'NZU-' + Utilities.getUuid(), created_at: now, updated_at: now, name: details.name,
    normalised_email: details.email, phone_e164: details.phone,
    email_status: details.email ? 'unverified' : '', phone_status: details.phone ? 'unverified' : '',
    identity_conflict: conflict,
  });
}

/** The contact's address for a channel, and the column with its marketing permission. */
function channelColumns(channel) {
  return channel === 'email'
    ? { address: 'normalised_email', marketing: 'email_marketing' }
    : { address: 'phone_e164', marketing: 'whatsapp_marketing' };
}

function isOptedIn(contact, consent) {
  const columns = channelColumns(consent.channel);
  return consent.purpose === 'marketing' && contact[columns.marketing] === 'yes' && contact[columns.address] === consent.address;
}

function recordConsent(contacts, events, contact, consent, captureId, origin, now) {
  const recorded = events.rows.some((row) =>
    row.capture_id === captureId && row.channel === consent.channel && row.purpose === consent.purpose);
  if (!recorded) {
    append(events, {
      event_id: Utilities.getUuid(), contact_id: contact.nazr_user_id, timestamp: now, channel: consent.channel,
      address: consent.address, purpose: consent.purpose, state: 'granted', notice_version: consent.notice_version,
      notice_text: consent.notice_text, capture_id: captureId, origin: origin,
    });
  }
  const columns = channelColumns(consent.channel);
  if (consent.purpose === 'marketing' && contact[columns.address] === consent.address) {
    const change = {};
    change[columns.marketing] = 'yes';
    update(contacts, contact, change);
  }
}

/* ---------- Menu for the team ---------- */

function onOpen() {
  SpreadsheetApp.getUi().createMenu('NAZR')
    .addItem('Record an opt-out', 'recordOptOut')
    .addToUi();
}

function recordOptOut() {
  const ui = SpreadsheetApp.getUi();
  const answer = ui.prompt('Record an opt-out', 'Email or WhatsApp number of the person who wants to stop messages:', ui.ButtonSet.OK_CANCEL);
  if (answer.getSelectedButton() !== ui.Button.OK) return;

  const lock = LockService.getScriptLock();
  lock.waitLock(12000);
  try {
    const count = optOut(answer.getResponseText());
    ui.alert(count ? 'Done. Marketing is now off for this address.' : 'No contact found with this email or number.');
  } finally {
    lock.releaseLock();
  }
}

function optOut(typed) {
  const value = String(typed || '').trim().toLowerCase();
  const channel = value.indexOf('@') >= 0 ? 'email' : 'whatsapp';
  const digits = value.replace(/\D/g, '');
  const columns = channelColumns(channel);
  const contacts = openTab(TABS.contacts);
  const matches = contacts.rows.filter((row) => {
    const address = row[columns.address];
    if (!address) return false;
    if (channel === 'email') return address === value;
    return digits.length >= 10 && address.replace(/\D/g, '').slice(-10) === digits.slice(-10);
  });
  const events = openTab(TABS.consents);
  const now = new Date();
  matches.forEach((contact) => {
    const change = { updated_at: now };
    change[columns.marketing] = 'no';
    update(contacts, contact, change);
    append(events, {
      event_id: Utilities.getUuid(), contact_id: contact.nazr_user_id, timestamp: now, channel: channel,
      address: contact[columns.address], purpose: 'marketing', state: 'withdrawn', origin: 'team',
    });
  });
  SpreadsheetApp.flush();
  return matches.length;
}

/* ---------- Reading and writing rows by column name ---------- */

function openTab(tab) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(tab.name);
  if (!sheet) throw new Error('Missing tab: ' + tab.name + '. Run setup().');
  const values = sheet.getDataRange().getValues();
  const headers = values[0].map(String);
  const missing = tab.columns.filter((column) => headers.indexOf(column) < 0);
  if (missing.length) throw new Error('Missing columns in ' + tab.name + ': ' + missing.join(', '));
  const rows = values.slice(1).map((cells, i) => {
    const row = { rowNumber: i + 2 };
    headers.forEach((header, c) => { row[header] = cells[c] instanceof Date ? cells[c] : String(cells[c]); });
    return row;
  });
  return { sheet: sheet, headers: headers, rows: rows, nextRow: values.length + 1, maxRows: sheet.getMaxRows() };
}

/** Text always goes in as plain text (the leading ' isn't shown), so it can never run as a formula. */
function toCell(value) {
  if (value === undefined || value === null || value === '') return '';
  return value instanceof Date ? value : "'" + String(value);
}

function append(table, record) {
  if (table.nextRow > table.maxRows) {
    table.sheet.insertRowsAfter(table.maxRows, 500);
    table.maxRows += 500;
  }
  const row = { rowNumber: table.nextRow };
  table.sheet.getRange(row.rowNumber, 1, 1, table.headers.length).setValues([table.headers.map((header) => toCell(record[header]))]);
  table.nextRow += 1;
  table.headers.forEach((header) => {
    const value = record[header];
    row[header] = value instanceof Date ? value : String(value === undefined || value === null ? '' : value);
  });
  table.rows.push(row);
  return row;
}

function update(table, row, changes) {
  Object.keys(changes).forEach((column) => {
    table.sheet.getRange(row.rowNumber, table.headers.indexOf(column) + 1).setValue(toCell(changes[column]));
    row[column] = changes[column];
  });
}

/* ---------- One-time setup ---------- */

/** Creates the tabs, the dashboard and the secret. Safe to run again: it only refreshes how existing tabs look. */
function setup() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  book.setSpreadsheetTimeZone('Asia/Kolkata');
  Object.keys(TABS).forEach((key) => {
    const tab = TABS[key];
    let sheet = book.getSheetByName(tab.name);
    if (!sheet) {
      sheet = book.insertSheet(tab.name);
      sheet.getRange(1, 1, 1, tab.columns.length).setValues([tab.columns]);
    }
    formatTab(sheet);
  });
  if (!book.getSheetByName('Dashboard')) buildDashboard(book);

  const properties = PropertiesService.getScriptProperties();
  if (!properties.getProperty('LEADS_SECRET')) {
    properties.setProperty('LEADS_SECRET', (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, ''));
  }
  console.log('Setup finished. The secret is in Project Settings > Script Properties > LEADS_SECRET.');
}

function formatTab(sheet) {
  const headers = sheet.getDataRange().getValues()[0].map(String);
  sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold').setBackground('#FFEDF7');
  sheet.setFrozenRows(1);
  headers.forEach((header, i) => {
    const cells = sheet.getRange(2, i + 1, sheet.getMaxRows() - 1, 1);
    if (DATE_COLUMNS.indexOf(header) >= 0) cells.setNumberFormat('dd mmm yyyy, hh:mm');
    if (header === 'stage') cells.setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(STAGES, true).build());
    sheet.setColumnWidth(i + 1, WIDE_COLUMNS[header] || 140);
  });
}

function buildDashboard(book) {
  const range = (tab, column) => {
    const letter = String.fromCharCode(65 + tab.columns.indexOf(column));
    return "'" + tab.name + "'!" + letter + '2:' + letter;
  };
  const rows = [
    ['Website sign-ups', '=COUNTA(' + range(TABS.captures, 'capture_id') + ')'],
    ['Contacts', '=COUNTA(' + range(TABS.contacts, 'nazr_user_id') + ')'],
    ['Opted in to email', '=COUNTIF(' + range(TABS.contacts, 'email_marketing') + ',"yes")'],
    ['Opted in to WhatsApp', '=COUNTIF(' + range(TABS.contacts, 'whatsapp_marketing') + ',"yes")'],
    ['Contacts to review', '=COUNTIF(' + range(TABS.contacts, 'identity_conflict') + ',"C*")'],
    ['Business enquiries', '=COUNTA(' + range(TABS.leads, 'lead_id') + ')'],
    ['High priority, not contacted yet', '=COUNTIFS(' + range(TABS.leads, 'priority') + ',"High",' + range(TABS.leads, 'stage') + ',"New")'],
    ['Team alert emails that failed', '=COUNTIF(' + range(TABS.leads, 'team_alert') + ',"FAILED")'],
  ].concat(STAGES.map((stage) => ['Stage: ' + stage, '=COUNTIF(' + range(TABS.leads, 'stage') + ',"' + stage + '")']));
  const sheet = book.insertSheet('Dashboard', 0);
  sheet.getRange(1, 1, 1, 2).setValues([['NAZR leads', 'Total']]).setFontWeight('bold').setBackground('#FFEDF7');
  sheet.getRange(2, 1, rows.length, 2).setValues(rows);
  sheet.setFrozenRows(1);
  sheet.setColumnWidth(1, 260);
}
