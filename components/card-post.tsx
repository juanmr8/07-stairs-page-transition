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
		<div className='m-2 w-fit rounded-md border-[2px] border-black bg-white p-2 shadow-[3px_4px_0px_0px_rgba(0,0,0,1)] ring-black'>
			<p className='border-b pb-1 font-mono font-extrabold tracking-tighter'>
				{heading}
			</p>
			<div className='flex gap-1'>
				{time && <Tag type='time' value={time} />}
				{exp && <Tag type='exp' value={exp.toString()} />}
				{loc && <Tag type='loc' value={loc} />}
				{peopleNeeded && signUps !== undefined && (
					<Tag type='people' value={`${signUps}/${peopleNeeded}`} />
				)}
			</div>
		</div>
	);
}

export default CardPost;
