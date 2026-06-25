export function formatDate(dateStr: string, locale = 'en'): string {
	return new Date(dateStr).toLocaleDateString(locale === 'sv' ? 'sv-SE' : 'en-GB', {
		weekday: 'short',
		month: 'short',
		day: 'numeric'
	});
}

export function formatTime(dateStr: string, locale = 'en'): string {
	return new Date(dateStr).toLocaleTimeString(locale === 'sv' ? 'sv-SE' : 'en-GB', {
		hour: '2-digit',
		minute: '2-digit'
	});
}

export function formatDateShort(dateStr: string): { month: string; day: string } {
	const d = new Date(dateStr);
	return {
		month: d.toLocaleString('en', { month: 'short' }).toUpperCase(),
		day: String(d.getDate())
	};
}

export function timeAgo(dateStr: string, locale = 'en'): string {
	const diff = Date.now() - new Date(dateStr).getTime();
	const minutes = Math.floor(diff / 60000);
	const hours = Math.floor(minutes / 60);
	const days = Math.floor(hours / 24);

	if (locale === 'sv') {
		if (minutes < 1) return 'just nu';
		if (minutes < 60) return `${minutes}m sedan`;
		if (hours < 24) return `${hours}h sedan`;
		return `${days}d sedan`;
	}
	if (minutes < 1) return 'just now';
	if (minutes < 60) return `${minutes}m ago`;
	if (hours < 24) return `${hours}h ago`;
	return `${days}d ago`;
}

export function slugify(str: string): string {
	return str
		.toLowerCase()
		.trim()
		.replace(/[^\w\s-]/g, '')
		.replace(/[\s_-]+/g, '-')
		.replace(/^-+|-+$/g, '');
}

export function initials(name: string | null | undefined): string {
	if (!name) return '?';
	return name
		.split(' ')
		.map((n) => n[0])
		.join('')
		.toUpperCase()
		.slice(0, 2);
}
