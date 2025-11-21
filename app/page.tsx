import { Link as TransitionLink } from 'next-transition-router';
import CardPost from '@/components/card-post';

const tags = [
	{
		heading: 'Picking up garbage at St. Lawrence County',
		time: '2-3hrs',
		exp: 1000,
		loc: 'Los Angeles',
		peopleNeeded: 2,
		signUps: 1,
	},
	{
		heading: 'Volunteer at Brooklyn Tree SK ',
		time: '6hrs',
		exp: 3000,
		loc: 'New York',
		peopleNeeded: 5,
		signUps: 1,
	},
];

export default function Page() {
	return (
		<div className=''>
			<h1>Stairs Page Transition</h1>
			{tags &&
				tags.map((tag: any, index: number) => {
					const { heading, time, exp, loc, peopleNeeded, signUps } = tag;
					return (
						<CardPost
							key={index}
							heading={heading}
							tags={{ time, exp, loc, peopleNeeded, signUps }}
						/>
					);
				})}
			<TransitionLink href='/demo' className=''>
				Demo
			</TransitionLink>
		</div>
	);
}
