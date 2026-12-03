// TEMPORARY DEMO MODE
// ===================
// While this is `true`, the Log in button opens the profile straight away
// and the admin panel opens without a password, so the pages can be shown
// without a real account. This BYPASSES ALL LOGIN SECURITY on the client.
//
// Set it back to `false` (or delete this file and its imports) before the
// site goes live. The server APIs still require a real login; this only
// changes what the browser lets you open.

export const DEMO_BYPASS_AUTH = true;

export const DEMO_USER = {
  _id: "demo-user",
  name: "Demo Student",
  email: "demo@eduwrites.com",
  role: "user",
  createdAt: new Date().toISOString(),
};

export const DEMO_ADMIN = {
  _id: "demo-admin",
  name: "Demo Admin",
  email: "admin@eduwrites.com",
  role: "admin",
  createdAt: new Date().toISOString(),
};
