import React from 'react'
import Card from './card'

function Reward({ children }: { children: React.ReactNode }) {
  return (
	<div className="border-2 bg-white p-2 py-1 rounded-md">{children}</div>
  )
}

export default Reward
