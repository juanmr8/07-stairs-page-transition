import React from 'react'

function Card({ children }: { children: React.ReactNode }) {
  return (
	<div className='m-2 w-fit rounded-md border-[2px] border-black bg-white p-2 shadow-[3px_4px_0px_0px_rgba(0,0,0,1)] ring-black'>
		{children}
	</div>
  )
}



export default Card;
