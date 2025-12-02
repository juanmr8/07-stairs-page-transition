import Card from './card';
import Tag from './tag';

interface Tags {
	time: string;
	exp: number;
	loc: string;
	peopleNeeded: number;
	signUps: number;
}
function CardPost({
	heading = 'Picking up garbage at St. Lawrence County',
	tags = { time: '', exp: 0, loc: '', peopleNeeded: 0, signUps: 0 },
}: {
	heading: string;
	tags?: Tags;
}) {
	const { time, exp, loc, peopleNeeded, signUps } = tags;
	return (
		<Card>
			<p className='border-b pb-1 font-mono text-[14px] font-extrabold tracking-tighter min-w-[fit-content] h-fit whitespace-nowrap'>
				{heading}
			</p>
			<div className='flex gap-1'>
				{exp && <Tag type='exp' value={exp.toString()} />}
				{time && <Tag type='time' value={time} />}
				{loc && <Tag type='loc' value={loc} />}
				{peopleNeeded && signUps !== undefined && (
					<Tag type='people' value={`${signUps}/${peopleNeeded}`} />
				)}
			</div>
			</Card>
	);
}

export default CardPost;
