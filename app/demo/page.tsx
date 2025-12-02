import React from 'react';
import { Link as TransitionLink } from 'next-transition-router';
import Sidebar from '@/components/sidebar';
import ActivityCard from '@/components/activity-card';

function DemoPage() {
	return (
		<div className='grid grid-cols-12 px-8 pt-10'>
			<div className='col-span-12'>
				<nav className='mb-4'>
					<TransitionLink href='/' className='text-sm text-gray-600 hover:text-black'>
						← Home
					</TransitionLink>
				</nav>
				<h1 className='font-display mb-19 max-w-[11ch] text-[80px] leading-[0.88] tracking-[-3.4px] uppercase'>
					Causes In your area
				</h1>
			</div>
			<div className='col-span-3'>
				<Sidebar />
			</div>
			<div className='col-span-9 grid grid-cols-3 gap-2 pl-6'>
				<ActivityCard
					heading='Tree-planting at Bentley Woods'
					image='/e07/tree-planting.jpg'
					exp={1000}
					time='3-5hrs'
					peopleNeeded={2}
					signUps={1}
				/>
				<ActivityCard
					heading='Community volunteering with local seniors'
					image='/e07/seniors.jpg'
					exp={1000}
					time='2-3hrs'
					peopleNeeded={2}
					signUps={1}
				/>
				<ActivityCard
					heading='Beach cleaning day at San Bernadillo'
					image='/e07/beach.jpg'
					exp={1000}
					time='2-3hrs'
					peopleNeeded={2}
					signUps={1}
				/>
			</div>
			DemoPage <TransitionLink href='/'>Home</TransitionLink>
		</div>
	);
}

export default DemoPage;
