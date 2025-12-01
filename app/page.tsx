import { Link as TransitionLink } from 'next-transition-router';
import CardPost from '@/components/card-post';
import CardItem from '@/components/card-item';
import Reward from '@/components/reward';
import Button from '@/components/button';

const tags = [
	{
		heading: 'Picking up garbage at Venice Beach',
		time: '2-3hrs',
		exp: 1000,
		loc: 'LA',
		peopleNeeded: 2,
		signUps: 1,
	},
	{
		heading: 'Volunteer at Brooklyn Tree SK ',
		time: '6hrs',
		exp: 3000,
		loc: 'NY',
		peopleNeeded: 5,
		signUps: 1,
	},
];

const items = [
	{
		image: 'e07/zara.jpg',
		content: 'Leather Studded Bag  ',
	},
	{
		image: 'e07/hotel.jpg',
		content: '1 Night for 2 at the New Yorker Hotel',
	},
];

export default function Page() {
	return (
		<div className='mx-[32px] gap-4 py-20 lg:grid lg:grid-cols-12'>
			<div className='col-span-12'>
				<TopSection />
			</div>
			{/* <TitleForm />
			<Star />
			<Items />
			<Tags />
			<Cash />
			<Button type='primary' content='Browse Causes' />
			<Button type='secondary' content='Sign Up' /> */}
			<TransitionLink href='/demo' className=''>
				Demo
			</TransitionLink>

		</div>
	);
}

const Tags = () => {
	return (
		<>
			{tags &&
				tags.map((tag: any, index: number) => {
					const { heading, time, exp, loc, peopleNeeded, signUps } = tag;
					return (
						<div
							key={index}
							className='w-fit-content col-span-3'
							style={{
								gridColumnEnd: index % 2 === 0 ? '13' : '5',
								marginTop: index % 2 === 0 ? '-1141px' : '-1050px',
							}}
						>
							<CardPost
								heading={heading}
								tags={{ time, exp, loc, peopleNeeded, signUps }}
							/>
						</div>
					);
				})}
		</>
	);
};

const TopSection = () => {
	return (
		<div className='grid grid-cols-12'>
			<div className='col-span-2 col-start-2'>
				<CardItem image='e07/zara.jpg' content='Leather Studded Bag' />
			</div>
			<TitleForm />
			<Star />
		</div>
	);
};

const Items = () => {
	return (
		<>
			{items.map((item: any, index: number) => {
				return (
					<div
						key={index}
						className='col-span-2 mr-[42px]'
						style={{
							gridColumnStart: index % 2 === 0 ? '2' : '11',
							marginRight: index % 2 === 0 ? '-14px' : '-2px',
							marginTop: index % 2 === 0 ? '-1091px' : '50px',
						}}
					>
						<CardItem image={item.image} content={item.content} />
					</div>
				);
			})}
		</>
	);
};

const TitleForm = () => {
	return (
		<div className='col-span-7 col-start-4 flex flex-col items-center justify-center'>
			<h1 className='flex flex-col items-center justify-center'>
				<span className='mb-4 flex gap-4 font-mono text-[20px] uppercase'>
					Earn{' '}
					<span className='relative'>
						<div className='bg-yellow-light absolute top-[-1px] right-[-10px] bottom-px left-[-10px] -z-10 rounded-md border border-black' />
						Rewards
					</span>
				</span>{' '}
				<span className='font-display max-w-[9ch] text-center text-[120px] leading-[85%] tracking-tighter uppercase'>
					By Helping Out{' '}
				</span>
			</h1>
			<div className='mt-[46px] mb-[12px] flex min-w-[350px] items-center justify-start rounded-md border-2'>
				<input
					type='text'
					className='h-full w-full px-2 py-3'
					placeholder='Your location...'
				/>
			</div>
			<Button type='primary' content='Browse Causes' href='/demo' />

		</div>
	);
};

const MainGuy = () => {
	return (
		<div className='relative grid grid-cols-7 pt-15'>
			{' '}
			<img src='e07/main-guy.jpg' className='col-span-5 col-start-2' alt='star' />
			<div className='absolute inset-0'></div>
		</div>
	);
};

const Star = () => {
	return (
		<div className='col-span-2 col-start-11'>
			<img src='e07/star.svg' alt='star' />
		</div>
	);
};

const Cash = () => {
	return (
		<div>
			<img src='e07/cash.svg' alt='cash' />
		</div>
	);
};
