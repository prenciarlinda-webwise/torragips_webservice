import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import createNextIntlPlugin from 'next-intl/plugin';
import { afterAll, describe, expect, it } from 'vitest';
import { isValidGtmId } from '@/lib/gtm-id.mjs';
import { assertRequiredEnv, envProblems, isValidApiUrl, isValidRecaptchaSiteKey, OPTIONAL_ENV, REQUIRED_ENV } from '@/lib/required-env.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const read = (file: string) => fs.readFileSync(path.join(ROOT, file), 'utf8');

// A well-formed value for every required variable. None of them is a real one.
const GOOD: Record<string, string> = {
  NEXT_PUBLIC_GTM_ID: 'GTM-AB12CD3',
  NEXT_PUBLIC_API_URL: 'https://api.example.org',
  NEXT_PUBLIC_RECAPTCHA_SITE_KEY: '6LcAbCdEfGhIjKlMnOpQrStUvWxYz0123456789a',
};
const required = REQUIRED_ENV.map((v) => v.name);

describe('the required variables', () => {
  it('are the container ID, the address of the dashboard API and the reCAPTCHA site key of the forms', () => {
    expect(required).toEqual(['NEXT_PUBLIC_GTM_ID', 'NEXT_PUBLIC_API_URL', 'NEXT_PUBLIC_RECAPTCHA_SITE_KEY']);
    expect(Object.keys(GOOD)).toEqual(required);
  });

  it('pass when every one of them is set and well formed', () => {
    expect(envProblems(GOOD)).toEqual([]);
    expect(() => assertRequiredEnv(GOOD)).not.toThrow();
  });

  it.each(required)('stop the build when only %s is missing, and name it', (name) => {
    const env: Record<string, string | undefined> = { ...GOOD };
    delete env[name];
    expect(envProblems(env)).toHaveLength(1);
    expect(() => assertRequiredEnv(env)).toThrow(new RegExp(`1 required environment variable is missing or malformed.\\n  - ${name} must be .* it is not set`));
  });

  it('name every variable that is wrong in one error, not only the first', () => {
    let message = '';
    try {
      assertRequiredEnv({ NEXT_PUBLIC_GTM_ID: 'G-AB12CD34EF', NEXT_PUBLIC_API_URL: 'http://127.0.0.1:8001' });
    } catch (error) {
      message = (error as Error).message;
    }
    expect(message).toMatch(/3 required environment variables are missing or malformed/);
    expect(message).toMatch(/NEXT_PUBLIC_GTM_ID must be .*, but it is set to "G-AB12CD34EF" \(a site built without it has no tracking\)/);
    expect(message).toMatch(/NEXT_PUBLIC_API_URL must be .*, but it is set to "http:\/\/127\.0\.0\.1:8001" \(without it the dashboard calls an address on the visitor's own computer/);
    expect(message).toMatch(/NEXT_PUBLIC_RECAPTCHA_SITE_KEY must be .*, but it is not set \(without it the quote form and the job application form cannot show the "not a robot" check/);
  });

  it('treat an empty value as missing', () => {
    for (const name of required) {
      const problems = envProblems({ ...GOOD, [name]: '' });
      expect(problems).toHaveLength(1);
      expect(problems[0]).toMatch(new RegExp(`^${name} must be .*, but it is not set \\(`));
    }
  });
});

describe('the container ID', () => {
  it('accepts a container ID', () => {
    expect(isValidGtmId(GOOD.NEXT_PUBLIC_GTM_ID)).toBe(true);
  });

  it.each([
    ['missing', undefined],
    ['empty', ''],
    ['prefix only', 'GTM-'],
    ['lower case', 'gtm-ab12cd3'],
    ['lower case suffix', 'GTM-ab12cd3'],
    ['a GA4 measurement ID', 'G-AB12CD34EF'],
    ['surrounding space', ' GTM-AB12CD3 '],
    ['two IDs', 'GTM-AB12CD3,GTM-ZZ99YY8'],
    ['the template placeholder', 'GTM-XXXXXXX'],
    ['not a string', 12345],
  ])('rejects a value that is %s', (_label, value) => {
    expect(isValidGtmId(value)).toBe(false);
    const env = { ...GOOD, NEXT_PUBLIC_GTM_ID: value as string | undefined };
    expect(envProblems(env)).toHaveLength(1);
    expect(() => assertRequiredEnv(env)).toThrow(/NEXT_PUBLIC_GTM_ID/);
  });
});

describe('the address of the dashboard API', () => {
  it.each(['https://api.example.org', 'https://www.example.org', 'https://example.org:8443', 'https://example.org/backend', 'https://localhost.example.org'])(
    'accepts %s',
    (value) => {
      expect(isValidApiUrl(value)).toBe(true);
    }
  );

  it.each([
    ['missing', undefined],
    ['empty', ''],
    // What the code falls back to in local development.
    ['the local backend', 'http://127.0.0.1:8001'],
    ['localhost', 'http://localhost:8001'],
    ['localhost over https', 'https://localhost:8001'],
    ['localhost written with a dot at the end', 'https://localhost.'],
    ['a name under .localhost', 'https://api.localhost'],
    ['a loopback address over https', 'https://127.0.0.1'],
    ['another loopback address', 'https://127.1.2.3:8001'],
    ['the IPv6 loopback address', 'https://[::1]:8001'],
    ['the "any address" placeholder', 'https://0.0.0.0:8001'],
    ['plain http, which a page served over https may not call', 'http://api.example.org'],
    ['an address that ends in a slash', 'https://api.example.org/'],
    ['a path that ends in a slash', 'https://api.example.org/backend/'],
    ['a host without the scheme', 'api.example.org'],
    ['a path only', '/api'],
    ['an address with a query', 'https://api.example.org?key=1'],
    ['an address with a fragment', 'https://api.example.org#top'],
    ['an address with a password', 'https://user:secret@api.example.org'],
    ['surrounding space', ' https://api.example.org '],
    ['two addresses', 'https://api.example.org,https://www.example.org'],
    ['not an address', 'yes'],
    ['not a string', 8001],
  ])('rejects a value that is %s', (_label, value) => {
    expect(isValidApiUrl(value)).toBe(false);
    const env = { ...GOOD, NEXT_PUBLIC_API_URL: value as string | undefined };
    expect(envProblems(env)).toHaveLength(1);
    expect(() => assertRequiredEnv(env)).toThrow(/NEXT_PUBLIC_API_URL/);
  });
});

describe('the reCAPTCHA site key', () => {
  it.each(['6LcAbCdEfGhIjKlMnOpQrStUvWxYz0123456789a', '6Lc_AbCdEfGhIjKlMnOpQrStUvWxYz-123456789'])('accepts %s', (value) => {
    expect(isValidRecaptchaSiteKey(value)).toBe(true);
  });

  it.each([
    ['missing', undefined],
    ['empty', ''],
    ['a container ID', 'GTM-AB12CD3'],
    ['an address', 'https://api.example.org'],
    ['one character short', '6LcAbCdEfGhIjKlMnOpQrStUvWxYz0123456789'],
    ['one character long', '6LcAbCdEfGhIjKlMnOpQrStUvWxYz0123456789ab'],
    ['40 characters that do not start with 6L', 'abcdefghijklmnopqrstuvwxyz0123456789abcd'],
    ['surrounding space', ' 6LcAbCdEfGhIjKlMnOpQrStUvWxYz0123456789a '],
    ['not a string', 6],
  ])('rejects a value that is %s', (_label, value) => {
    expect(isValidRecaptchaSiteKey(value)).toBe(false);
    const env = { ...GOOD, NEXT_PUBLIC_RECAPTCHA_SITE_KEY: value as string | undefined };
    expect(envProblems(env)).toHaveLength(1);
    expect(() => assertRequiredEnv(env)).toThrow(/NEXT_PUBLIC_RECAPTCHA_SITE_KEY/);
  });

  // Each value is turned down in another one's place.
  it('is not taken for the API address, nor the API address for it', () => {
    const swapped = { ...GOOD, NEXT_PUBLIC_API_URL: GOOD.NEXT_PUBLIC_RECAPTCHA_SITE_KEY, NEXT_PUBLIC_RECAPTCHA_SITE_KEY: GOOD.NEXT_PUBLIC_API_URL };
    expect(envProblems(swapped)).toHaveLength(2);
  });
});

// The check as the build runs it: a Node script, before Next starts.
describe('scripts/check-env.mjs', () => {
  const SCRIPT = path.join(ROOT, 'scripts/check-env.mjs');
  const folders: string[] = [];
  afterAll(() => folders.forEach((folder) => fs.rmSync(folder, { recursive: true, force: true })));

  // Runs in a folder of its own, with nothing in the environment but what the test gives it,
  // so the .env files and the variables of the checkout the tests run from are never read.
  function check(env: Record<string, string>, files: Record<string, string> = {}) {
    const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'check-env-'));
    folders.push(folder);
    for (const [name, text] of Object.entries(files)) fs.writeFileSync(path.join(folder, name), text);
    const run = spawnSync(process.execPath, [SCRIPT], {
      cwd: folder,
      env: { PATH: process.env.PATH ?? '', NODE_ENV: 'production', ...env },
      encoding: 'utf8',
    });
    return { status: run.status, out: run.stdout, err: run.stderr };
  }
  const asFile = (env: Record<string, string>) => Object.entries(env).map(([name, value]) => `${name}=${value}\n`).join('');

  it('lets the build go on when every required variable is set', () => {
    const run = check(GOOD);
    expect(run.err).toBe('');
    expect(run.out).toMatch(/Build check passed/);
    expect(run.status).toBe(0);
  });

  it.each(required)('stops the build when %s is missing, and names it', (name) => {
    const env = { ...GOOD };
    delete env[name];
    const run = check(env);
    expect(run.status).toBe(1);
    expect(run.err).toMatch(new RegExp(`1 required environment variable is missing or malformed.\\n  - ${name} must be .* it is not set`));
    expect(run.out).not.toMatch(/passed/);
  });

  it('stops the build when nothing is set, and names every variable', () => {
    const run = check({});
    expect(run.status).toBe(1);
    for (const name of required) expect(run.err).toContain(`  - ${name} must be`);
  });

  it.each([
    ['NEXT_PUBLIC_GTM_ID', 'G-AB12CD34EF'],
    ['NEXT_PUBLIC_API_URL', 'http://127.0.0.1:8001'],
    ['NEXT_PUBLIC_RECAPTCHA_SITE_KEY', 'not-a-key'],
  ])('stops the build on a malformed %s', (name, value) => {
    const run = check({ ...GOOD, [name]: value });
    expect(run.status).toBe(1);
    expect(run.err).toContain(`${name} must be`);
    expect(run.err).toContain(`it is set to "${value}"`);
    expect(run.err).toContain('1 required environment variable is missing or malformed');
  });

  it.each(['.env.production.local', '.env.local', '.env.production', '.env'])('reads the values from %s in the folder it runs in, as next build does', (file) => {
    const run = check({}, { [file]: asFile(GOOD) });
    expect(run.err).toBe('');
    expect(run.status).toBe(0);
  });

  // The rule next build follows: what the environment sets, even to nothing, wins over a file.
  it('does not fill a variable that is set but empty from a file', () => {
    const run = check({ NEXT_PUBLIC_GTM_ID: '' }, { '.env.production': asFile(GOOD) });
    expect(run.status).toBe(1);
    expect(run.err).toContain('NEXT_PUBLIC_GTM_ID must be');
    expect(run.err).not.toContain('NEXT_PUBLIC_API_URL must be');
  });
});

describe('how the build is wired', () => {
  const pkg = JSON.parse(read('package.json')) as { scripts: Record<string, string> };
  const config = read('next.config.mjs');
  const SOURCE = /\.(ts|tsx|js|jsx|mjs|cjs|mts)$/;
  const walk = (dir: string): string[] =>
    fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) return walk(full);
      return SOURCE.test(entry.name) ? [full] : [];
    });

  it('runs the check before every build, through the prebuild step of npm run build', () => {
    expect(pkg.scripts.prebuild.split('&&').map((step) => step.trim())).toContain('node scripts/check-env.mjs');
    expect(pkg.scripts.build).toMatch(/^next build\b/);
    expect(read('scripts/check-env.mjs')).toContain('assertRequiredEnv(process.env)');
  });

  // npm runs prebuild for `npm run build` only. A second script that called next build
  // itself would build the site without the check.
  it('has no other script that builds the site around the check', () => {
    const builders = Object.entries(pkg.scripts)
      .filter(([name, command]) => name !== 'build' && /\bnext\s+build\b/.test(command))
      .map(([name]) => name);
    expect(builders).toEqual([]);
    expect(pkg.scripts.export).toBe('npm run build');
  });

  // A host may wrap next.config.mjs in a config it generates and merge a plain object only.
  // A config function is dropped there, with every setting in the file.
  it('keeps next.config.mjs a plain object export', () => {
    expect(config).toMatch(/^const nextConfig = withNextIntl\(\{$/m);
    expect(config.match(/^export default\b.*$/gm)).toEqual(['export default nextConfig;']);
    const code = config.replace(/^\s*(\/\/|\/\*).*$/gm, '');
    expect(code).toContain('trailingSlash: true');
    expect(code).not.toMatch(/\bfunction\b|=>|process\.env|\bphase\b/);
  });

  // The file is read as text above, so this holds the other half: what the plugin hands
  // back for an object is an object, not a function Next would have to call.
  it('gets an object back from the next-intl plugin', () => {
    const applied = createNextIntlPlugin('./src/lib/i18n/request.ts')({ trailingSlash: true });
    expect(typeof applied).toBe('object');
    expect(applied).toMatchObject({ trailingSlash: true });
    expect(applied).not.toBeInstanceOf(Promise);
  });

  // On such a host the file named next.config.mjs is the generated wrapper, so an import of
  // it gets whatever that wrapper exports. Code that needs a setting reads the file as text.
  it('imports next.config.mjs nowhere', () => {
    const importers = ['src', 'tests', 'scripts']
      .flatMap((dir) => walk(path.join(ROOT, dir)))
      .filter((file) => /(from|import|require\()\s*['"][^'"]*next\.config(\.[cm]?[jt]s)?['"]/.test(fs.readFileSync(file, 'utf8')))
      .map((file) => path.relative(ROOT, file));
    expect(importers).toEqual([]);
  });

  // A test file must never be able to stop a deploy: the production build type-checks the
  // site only, and the tests have a type check of their own (npm run typecheck).
  it('keeps the tests out of the type check of the production build', () => {
    const production = JSON.parse(read('tsconfig.json')) as { exclude: string[] };
    expect(production.exclude).toContain('tests');
    const tests = JSON.parse(read('tests/tsconfig.json')) as { extends: string; include: string[] };
    expect(tests.extends).toBe('../tsconfig.json');
    expect(tests.include).toContain('./**/*.ts');
    expect(pkg.scripts.typecheck).toBe('tsc --noEmit && tsc --noEmit -p tests');
  });
});

describe('the list of variables', () => {
  const SOURCE = /\.(ts|tsx|js|jsx|mjs|cjs)$/;
  const walk = (dir: string): string[] =>
    fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) return walk(full);
      return SOURCE.test(entry.name) ? [full] : [];
    });
  const files = [
    ...['src', 'scripts'].flatMap((dir) => walk(path.join(ROOT, dir))),
    ...['next.config.mjs', 'tailwind.config.ts', 'postcss.config.js'].map((file) => path.join(ROOT, file)),
  ];
  const readByCode = new Set(
    files.flatMap((file) =>
      fs
        .readFileSync(file, 'utf8')
        .split('\n')
        .filter((line) => !/^\s*(\/\/|\/\*|\*)/.test(line))
        .flatMap((line) => [...line.matchAll(/process\.env\.([A-Z0-9_]+)/g)].map((m) => m[1]))
    )
  );

  it('finds the variables the code reads', () => {
    expect([...readByCode].sort()).toEqual([...required].sort());
  });

  // Read any other way (process.env[name], destructuring), a variable would slip past the
  // list above. Only the build check itself looks at the whole environment.
  it('reads the environment by name only', () => {
    const others = files
      .filter((file) => /process\.env(?!\.[A-Z0-9_]+\b)/.test(fs.readFileSync(file, 'utf8').replace(/^\s*(\/\/|\/\*|\*).*$/gm, '')))
      .map((file) => path.relative(ROOT, file));
    expect(others).toEqual(['scripts/check-env.mjs']);
  });

  it('classifies every variable the code reads as required or optional', () => {
    const known = [...required, ...Object.keys(OPTIONAL_ENV)];
    expect([...readByCode].filter((name) => !known.includes(name))).toEqual([]);
  });

  it('lists no variable as both required and optional, and none the code does not read', () => {
    expect(required.filter((name) => name in OPTIONAL_ENV)).toEqual([]);
    expect([...required, ...Object.keys(OPTIONAL_ENV)].filter((name) => !readByCode.has(name))).toEqual([]);
  });

  it.each(required)('has %s in .env.example with no value, and in the README', (name) => {
    expect(read('.env.example')).toMatch(new RegExp(`^${name}=$`, 'm'));
    expect(read('README.md')).toContain(`| \`${name}\` |`);
  });

  it('commits no env file with values', () => {
    const lines = read('.env.example').split('\n').filter((line) => line.trim() && !line.startsWith('#'));
    expect(lines).toEqual(required.map((name) => `${name}=`));
    const ignored = read('.gitignore');
    expect(ignored).toMatch(/^\.env\*\.local$/m);
    expect(ignored).toMatch(/^\.env$/m);
  });
});
