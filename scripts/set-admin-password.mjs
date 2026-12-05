import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import readline from 'node:readline/promises';
import { fileURLToPath } from 'node:url';
import {
    generateStrongPassword,
    validatePasswordStrength,
    hashPassword
} from '../lib/security.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const ENV_LOCAL_PATH = path.join(ROOT_DIR, '.env.local');

async function upsertEnvLocal(updates) {
    let existing = '';
    try {
        existing = await fs.readFile(ENV_LOCAL_PATH, 'utf8');
    } catch {
        existing = '';
    }

    const lines = existing ? existing.split(/\r?\n/) : [];
    const seen = new Set();
    const out = lines.map((line) => {
        const match = line.match(/^([A-Za-z_][A-Za-z0-9_]*)=/);
        if (match && Object.prototype.hasOwnProperty.call(updates, match[1])) {
            const key = match[1];
            seen.add(key);
            return `${key}=${JSON.stringify(updates[key])}`;
        }
        return line;
    });

    for (const [k, v] of Object.entries(updates)) {
        if (!seen.has(k)) {
            out.push(`${k}=${JSON.stringify(v)}`);
        }
    }

    const finalContent = out.filter((line, idx, arr) => !(line === '' && arr[idx - 1] === '')).join('\n').trimEnd() + '\n';
    await fs.writeFile(ENV_LOCAL_PATH, finalContent, { encoding: 'utf8', mode: 0o600 });
    await fs.chmod(ENV_LOCAL_PATH, 0o600);
}

async function main() {
    const args = process.argv.slice(2);
    let plainPassword = '';

    if (args.includes('--generate') || !process.stdin.isTTY) {
        plainPassword = generateStrongPassword(32);
    } else {
        const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
        try {
            const answer = await rl.question('Enter new admin password (>=16 chars with upper/lower/digit/symbol, or press Enter to auto-generate 32-char passphrase): ');
            plainPassword = answer.trim() || generateStrongPassword(32);
        } finally {
            rl.close();
        }
    }

    const strength = validatePasswordStrength(plainPassword);
    if (!strength.valid) {
        console.error(`Error: ${strength.reason}`);
        process.exit(1);
    }

    const passwordHash = hashPassword(plainPassword);
    let existingEnv = '';
    try {
        existingEnv = await fs.readFile(ENV_LOCAL_PATH, 'utf8');
    } catch {
        existingEnv = '';
    }
    const hasSessionSecret = /^SESSION_SECRET="?.{32,}"?$/m.test(existingEnv);

    const updates = {
        ADMIN_PASSWORD_HASH: passwordHash
    };
    if (!hasSessionSecret) {
        updates.SESSION_SECRET = crypto.randomBytes(48).toString('hex');
    }

    await upsertEnvLocal(updates);

    console.log('\n============================================================');
    console.log('Happy Tummy CMS Owner Credentials Configured (.env.local)');
    console.log('Stored strictly as salted scrypt hash (plaintext never saved).');
    console.log('------------------------------------------------------------');
    console.log(`OWNER_PASSWORD: ${plainPassword}`);
    console.log('============================================================\n');
}

main().catch((err) => {
    console.error('Failed to set admin password:', err);
    process.exit(1);
});
