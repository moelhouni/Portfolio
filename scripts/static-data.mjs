// Writes resources/data/site.json for the static build:
// the contact links, and the last year of GitHub contributions.
// Reads CONTACT_WHATSAPP, CONTACT_EMAIL, GITHUB_TOKEN and GITHUB_USERNAME (default moelhouni) from the environment.
import { writeFileSync } from 'node:fs';

const env = process.env;
const login = env.GITHUB_USERNAME || 'moelhouni';

const query = `query($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar { weeks { contributionDays { date contributionCount } } }
    }
  }
}`;

async function contributions() {
    if (!env.GITHUB_TOKEN) {
        console.warn('No GITHUB_TOKEN, the activity section stays hidden.');

        return null;
    }

    const res = await fetch('https://api.github.com/graphql', {
        method: 'POST',
        headers: {
            Authorization: `Bearer ${env.GITHUB_TOKEN}`,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query, variables: { login } }),
    });

    if (!res.ok) {
        throw new Error(`GitHub answered ${res.status}`);
    }

    const weeks =
        (await res.json()).data?.user?.contributionsCollection
            ?.contributionCalendar?.weeks ?? [];

    return weeks.flatMap((w) =>
        w.contributionDays.map((d) => ({
            date: d.date,
            count: d.contributionCount,
        })),
    );
}

const site = {
    contact: {
        whatsapp: env.CONTACT_WHATSAPP || null,
        email: env.CONTACT_EMAIL || null,
    },
    contributions: await contributions(),
};

writeFileSync(
    new URL('../resources/data/site.json', import.meta.url),
    JSON.stringify(site) + '\n',
);
console.log(
    `site.json written, ${site.contributions?.length ?? 0} days of activity.`,
);
