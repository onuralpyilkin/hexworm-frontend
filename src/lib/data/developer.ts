import type { TranslationKey } from '#lib/i18n/en.ts';
import { site } from '#lib/config/site.ts';

/* -------------------------------------------------------------------------- */
/* Journey                                                                    */
/* -------------------------------------------------------------------------- */

export interface Milestone {
	id: string;
	index: string;
	titleKey: TranslationKey;
	descriptionKey: TranslationKey;
}

export const milestones = [
	{
		id: 'spark',
		index: '01',
		titleKey: 'developer.timeline.spark.title',
		descriptionKey: 'developer.timeline.spark.description'
	},
	{
		id: 'academy',
		index: '02',
		titleKey: 'developer.timeline.academy.title',
		descriptionKey: 'developer.timeline.academy.description'
	},
	{
		id: 'industry',
		index: '03',
		titleKey: 'developer.timeline.industry.title',
		descriptionKey: 'developer.timeline.industry.description'
	},
	{
		id: 'independent',
		index: '04',
		titleKey: 'developer.timeline.independent.title',
		descriptionKey: 'developer.timeline.independent.description'
	}
] as const satisfies readonly Milestone[];

/* -------------------------------------------------------------------------- */
/* Technical stack                                                            */
/* -------------------------------------------------------------------------- */

export interface TechGroup {
	id: 'game' | 'web' | 'design';
	titleKey: TranslationKey;
	items: readonly string[];
}

export const techGroups = [
	{
		id: 'game',
		titleKey: 'developer.stack.game',
		items: ['Unity', 'C#', 'Shader Graph', '2.5D / 3D Systems', 'WebGL / XR']
	},
	{
		id: 'web',
		titleKey: 'developer.stack.web',
		items: ['SvelteKit', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Go', 'PostgreSQL', 'Docker']
	},
	{
		id: 'design',
		titleKey: 'developer.stack.design',
		items: ['UX / UI Design', 'Responsive Systems', 'Linux', 'Git']
	}
] as const satisfies readonly TechGroup[];

/* -------------------------------------------------------------------------- */
/* Devlog                                                                      */
/* -------------------------------------------------------------------------- */

export type DevlogStatus = 'completed' | 'inProgress' | 'active';

export interface DevlogEntry {
	id: 'combat' | 'payloads' | 'art' | 'dossier';
	code: string;
	titleKey: TranslationKey;
	bodyKey: TranslationKey;
	status: DevlogStatus;
}

export const devlogEntries = [
	{
		id: 'combat',
		code: 'LOG // 01',
		titleKey: 'developer.devlog.entries.combat.title',
		bodyKey: 'developer.devlog.entries.combat.body',
		status: 'completed'
	},
	{
		id: 'payloads',
		code: 'LOG // 02',
		titleKey: 'developer.devlog.entries.payloads.title',
		bodyKey: 'developer.devlog.entries.payloads.body',
		status: 'inProgress'
	},
	{
		id: 'art',
		code: 'LOG // 03',
		titleKey: 'developer.devlog.entries.art.title',
		bodyKey: 'developer.devlog.entries.art.body',
		status: 'completed'
	},
	{
		id: 'dossier',
		code: 'LOG // 04',
		titleKey: 'developer.devlog.entries.dossier.title',
		bodyKey: 'developer.devlog.entries.dossier.body',
		status: 'active'
	}
] as const satisfies readonly DevlogEntry[];

export const devlogStatusStyles: Record<
	DevlogStatus,
	{ text: string; border: string; dot: string; labelKey: TranslationKey }
> = {
	completed: {
		text: 'text-accent-tech',
		border: 'border-accent-tech/50',
		dot: 'bg-accent-tech',
		labelKey: 'developer.devlog.status.completed'
	},
	inProgress: {
		text: 'text-accent-primary',
		border: 'border-accent-primary/50',
		dot: 'bg-accent-primary',
		labelKey: 'developer.devlog.status.inProgress'
	},
	active: {
		text: 'text-accent-secondary',
		border: 'border-accent-secondary/50',
		dot: 'bg-accent-secondary',
		labelKey: 'developer.devlog.status.active'
	}
};

/* -------------------------------------------------------------------------- */
/* Contact                                                                    */
/* -------------------------------------------------------------------------- */

export interface ContactLink {
	id: 'email' | 'github' | 'linkedin';
	labelKey: TranslationKey;
	href: string;
	external: boolean;
}

export const contactLinks = [
	{ id: 'email', labelKey: 'footer.email', href: site.contact.emailHref, external: false },
	{ id: 'github', labelKey: 'footer.github', href: site.contact.github, external: true },
	{ id: 'linkedin', labelKey: 'footer.linkedin', href: site.contact.linkedin, external: true }
] as const satisfies readonly ContactLink[];
