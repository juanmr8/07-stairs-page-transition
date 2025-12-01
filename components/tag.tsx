import { Clock, Star, MapPin, Users, LucideIcon } from 'lucide-react';

interface TagConfig {
	bgColor: string;
	icon: LucideIcon;
	label?: string;
	textColor: string;
}

const tagConfig: Record<string, TagConfig> = {
	time: {
		bgColor: 'bg-cyan-light',
		icon: Clock,
		label: 'Time',
		textColor: 'text-gray-500',
	},
	exp: {
		bgColor: 'bg-yellow-light',
		icon: Star,
		label: 'XP',
		textColor: 'text-gray-500',
	},
	loc: {
		bgColor: 'bg-purple-light',
		icon: MapPin,
		label: 'Location',
		textColor: 'text-gray-500',
	},
	people: {
		bgColor: 'bg-foreground text-background font-[500] font-mono ',
		icon: Users,
		label: 'People',
		textColor: 'text-background',
	},
};

export default function Tag({
	type = 'time',
	value,
}: {
	type: 'time' | 'exp' | 'loc' | 'people';
	value: string;
}) {
	const config = tagConfig[type];

	if (!config) return null;

	const Icon = config.icon;

	return (
		<div className='flex gap-1 min-w-[fit-content]'>
			<p
				className={`mt-1 rounded-md border ${config.bgColor} flex items-center gap-1 px-2 py-[2px] text-sm ${config.textColor}`}
			>
				<Icon className='h-3.5 w-3.5' />
				<span>{value}</span>
			</p>
		</div>
	);
}
