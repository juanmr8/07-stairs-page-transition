import React from 'react';
import Card from './card';
import Link from 'next/link';
import { Link as TransitionLink } from "next-transition-router";

function Button({
	type = 'primary',
	content = 'Button',
	href = '/',
}: {
	type: 'primary' | 'secondary';
	content?: string;
	href?: string;
}) {
	return (
		<TransitionLink href={href}>
			<button
				className={`bg-purple m-2 w-fit rounded-md border-[2px] border-black p-2 shadow-[3px_4px_0px_0px_rgba(0,0,0,1)] ring-black cursor-pointer`}
				style={{
					padding: type === 'primary' ? '8px 32px' : '8px 16px',
				}}
			>
				{content}
			</button>
		</TransitionLink>
	);
}

export default Button;
