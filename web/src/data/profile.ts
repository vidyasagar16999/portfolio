import { z } from "zod";

const text = z.string().trim().min(1);

const profileSchema = z.strictObject({
  name: text,
  intro: text,
  links: z.array(
    z.strictObject({
      label: text,
      // What visitors read. Without it they see the label.
      text: text.optional(),
      href: z.string().regex(/^(https:\/\/|mailto:|tel:)\S+$/, {
        error: 'a link must start with "https://", "mailto:" or "tel:"',
      }),
    }),
  ),
});

export type Profile = z.infer<typeof profileSchema>;

const PLACEHOLDER_NAME = "Your Name";

export function parseProfile(raw: unknown): Profile {
  const result = profileSchema.safeParse(raw);
  if (!result.success) {
    throw new Error(`Problem in src/data/profile.ts:\n${z.prettifyError(result.error)}`);
  }
  return result.data;
}

export function isDraft(person: Profile): boolean {
  return person.name === PLACEHOLDER_NAME || person.links.length === 0;
}

// Your details.
export const profile = parseProfile({
  name: "Vidya Sagar Mallam",
  intro: "I build software and AI solutions for real business problems.",
  links: [
    {
      label: "Email",
      text: "vidyasagar16999@gmail.com",
      href: "mailto:vidyasagar16999@gmail.com",
    },
    { label: "Mobile", text: "+91 9182657905", href: "tel:+919182657905" },
    {
      label: "LinkedIn",
      text: "Vidya Sagar Mallam",
      href: "https://www.linkedin.com/in/vidya-sagar-mallam-8691a914b/",
    },
  ],
});
