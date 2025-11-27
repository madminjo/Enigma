import React from 'react'

import Header from '../../components/header/Header'
import Footer from '../../components/footer/Footer'
import Ready from '../../components/ready/Ready'
import Join from '../../components/join/Join'
import Ai from '../../components/ai/Ai'

const Developer = () => {
	return (
		<div className='bg-gray-950 min-h-screen'>
			<div className='w-[1440px] m-auto flex flex-col'>
				<Header />
				<Join />
				<Ai />
				<Ready />
				<Footer />
			</div>
		</div>
	)
}

export default Developer
