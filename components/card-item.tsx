import React from 'react';
import Card from './card';

function CardItem({ image, content = '' }: { image: string; content: string }) {
	return (
		<Card>
			<div  className='max-w-[170px] flex flex-col gap-2'>
				<img
					src={image}
					alt='card image'
					className='aspect-square rounded-sm border-[2px] border-black object-cover'
				/>
				<p className='text-sm'>{content}</p>
			</div>
		</Card>
	);
}

export default CardItem;
