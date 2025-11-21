'use client';

import gsap from 'gsap';
import { TransitionRouter } from 'next-transition-router';
import { useRef } from 'react';

export function Providers({ children }: { children: React.ReactNode }) {
	return (
		<TransitionRouter
			leave={next => {
				const tl = gsap.timeline();
				tl.to('.column', {
					y: '0%',
					duration: 0.5,
					stagger: 0.1,
					ease: 'power2.inOut',
				});
				tl.call(() => {
					next();
				});
			}}
			enter={next => {
				const tl = gsap.timeline();
				tl.to('.column', {
					y: '100%',
					duration: 0.5,
					stagger: 0.1,
					ease: 'power2.inOut',
				});
				tl.call(() => {
					next();
				});
			}}
		>
			<main>{children}</main>
			<div className='pointer-events-none fixed top-0 left-0 grid h-full w-full grid-cols-5'>
				<div className='column'>1</div>
				<div className='column'>2</div>
				<div className='column'>3</div>
				<div className='column'>4</div>
				<div className='column'>5</div>
			</div>
		</TransitionRouter>
	);
}
