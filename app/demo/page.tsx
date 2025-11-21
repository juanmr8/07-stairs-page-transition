import React from 'react'
import { Link as TransitionLink } from "next-transition-router";

function DemoPage() {
  return (
	<div>DemoPage <TransitionLink href="/">Home</TransitionLink></div>
  )
}

export default DemoPage
