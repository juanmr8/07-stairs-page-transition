import React from 'react';
import Tag from './tag';

function ActivityCard({
	heading = 'Activity Type',
	image = '/imgs/img-1.png',
	exp = 0,
	time = '',
	peopleNeeded = 0,
	signUps = 0,
}: {
	heading: string;
	image: string;
	exp: number;
	time: string;
	peopleNeeded: number;
	signUps: number;
}) {
	return (
		<div className='flex flex-col p-4 border'>
			<img src={image} alt={heading} className='w-full h-full object-cover aspect-317/239' />
			<p className='text-lg font-mono tracking-tight leading-[.95] pt-3 pb-2'>{heading}</p>
			<div className='flex items-center gap-2'>
				<Tag type='time' value={time} />
				<Tag type='exp' value={exp.toString()} />
				<Tag type='people' value={`${signUps}/${peopleNeeded}`} />
			</div>
		</div>
	);
}

export default ActivityCard;
