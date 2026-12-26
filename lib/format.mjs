// Capitalises the first letter of each word ("farmer's market" -> "Farmer's Market").
export const title = (s) => s.toLowerCase().replace(/(^|\s)\S/g, (c) => c.toUpperCase());

// Start of the current calendar month in India (UTC+05:30), as an ISO timestamp.
export const monthStartIST = (now = new Date()) => {
  const ist = new Date(now.getTime() + 330 * 60 * 1000);
  return new Date(Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), 1) - 330 * 60 * 1000).toISOString();
};
