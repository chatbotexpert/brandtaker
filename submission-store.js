const { access, link, mkdir, rename, unlink, writeFile } = require('node:fs/promises');
const { randomUUID } = require('node:crypto');
const path = require('node:path');
const { head, put } = require('@vercel/blob');

const directories = {
  inquiries: process.env.CONTACT_DATA_DIR || path.join(__dirname, 'data', 'inquiries'),
  newsletter: process.env.NEWSLETTER_DATA_DIR || path.join(__dirname, 'data', 'newsletter')
};

function usesBlobStorage() {
  return Boolean(process.env.BLOB_STORE_ID || process.env.BLOB_READ_WRITE_TOKEN);
}

function submissionsAvailable() {
  return usesBlobStorage() || !process.env.VERCEL;
}

async function inquiryExists(id) {
  if (typeof id !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(id)) return false;
  if (!submissionsAvailable()) return false;

  const filename = `${id}.json`;
  try {
    if (usesBlobStorage()) await head(`inquiries/${filename}`);
    else await access(path.join(directories.inquiries, filename));
    return true;
  } catch {
    return false;
  }
}

async function saveSubmission(collection, id, record) {
  const body = JSON.stringify(record, null, 2);
  const filename = `${id}.json`;
  const isSignup = collection === 'newsletter';

  if (usesBlobStorage()) {
    const key = `${collection}/${filename}`;
    try {
      await put(key, body, { access: 'private', contentType: 'application/json', allowOverwrite: false, addRandomSuffix: false });
    } catch (error) {
      if (!isSignup) throw error;
      // A duplicate signup is successful only if the original record still exists.
      const existing = await head(key).catch(() => null);
      if (!existing) throw error;
    }
    return;
  }

  if (!submissionsAvailable()) throw new Error('Private submission storage is not connected');

  const directory = directories[collection];
  const draft = path.join(directory, `${randomUUID()}.tmp`);
  const destination = path.join(directory, filename);
  await mkdir(directory, { recursive: true, mode: 0o700 });
  try {
    await writeFile(draft, body, { flag: 'wx', mode: 0o600 });
    if (isSignup) {
      await link(draft, destination).catch((error) => {
        if (error.code !== 'EEXIST') throw error;
      });
    } else {
      await rename(draft, destination);
    }
  } finally {
    await unlink(draft).catch((error) => {
      if (error.code !== 'ENOENT') console.error('Submission temporary file could not be removed:', error.code || error.name);
    });
  }
}

module.exports = { inquiryExists, saveSubmission, submissionsAvailable };
