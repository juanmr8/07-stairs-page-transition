'use client';
import { ChevronRight } from 'lucide-react';
import React, { useState } from 'react';
function Sidebar() {
	const [open, setOpen] = useState(false);

	const handleClick = (name: string) => {
		setOpen(!open);
	};

	const toggles = ['Activity Type', 'DURATION', 'Distance to me', 'Time'];

	return (
		<div className='flex flex-col rounded-md border-2'>
			{toggles.map((name, index) => (
				<SidebarToggle
					key={name}
					name={name}
					isLast={index === toggles.length - 1}
				/>
			))}
		</div>
	);
}

const SidebarToggle = ({
	name = 'sidebar item',
	isLast = false,
}: {
	name: string;
	isLast?: boolean;
}) => {
	const [open, setOpen] = useState(false);
	const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
		setOpen(!open);
	};
	return (
		<div className='font-mono uppercase'>
			<button
				className={`flex w-full items-center justify-between p-4 ${!isLast ? 'border-b-2' : ''}`}
				onClick={handleClick}
			>
				<p className='font-mono uppercase'>{name}</p>
				<div>
					<ChevronRight
						className='animate-all size-4 duration-300'
						style={{ transform: open ? 'rotate(90deg)' : 'rotate(0deg)' }}
					/>
				</div>
			</button>
			<div
				className={`overflow-hidden transition-all duration-300 ease-in-out ${open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
			>
				<div
					className={`flex flex-col gap-2 border-black p-4 text-start leading-[.88] tracking-tight text-[#686868] normal-case ${!isLast ? 'border-b-2' : 'border-t-2'}`}
				>
					<div className='flex items-center justify-between'>
						<p>Activity Type</p>
						<div className='h-4 w-4 rounded-sm border border-gray-400'></div>
					</div>
					<div className='flex items-center justify-between'>
						<p>Location</p>
						<div className='h-4 w-4 rounded-sm border border-gray-400'></div>
					</div>
					<div className='flex items-center justify-between'>
						<p>Date</p>
						<div className='h-4 w-4 rounded-sm border border-gray-400'></div>
					</div>
					<div className='flex items-center justify-between'>
						<p>Time</p>
						<div className='h-4 w-4 rounded-sm border border-gray-400'></div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Sidebar;
