import { Clock, Star, MapPin, Users, LucideIcon } from 'lucide-react';

interface TagConfig {
	bgColor: string;
	icon: LucideIcon;
	label?: string;
}

const tagConfig: Record<string, TagConfig> = {
	time: {
		bgColor: 'bg-amber-50',
		icon: Clock,
		label: 'Time',
	},
	exp: {
		bgColor: 'bg-blue-50',
		icon: Star,
		label: 'XP',
	},
	loc: {
		bgColor: 'bg-green-50',
		icon: MapPin,
		label: 'Location',
	},
	people: {
		bgColor: 'bg-purple-50',
		icon: Users,
		label: 'People',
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
		<div className='flex gap-1'>
			<p
				className={`mt-1 rounded-md border ${config.bgColor} flex items-center gap-1 px-2 py-[2px] text-sm text-gray-500`}
			>
				<Icon className='h-3.5 w-3.5' />
				<span>{value}</span>
			</p>
		</div>
	);
}
