import React from 'react'

import Header from '../../components/header/Header'
import Subman from '../../components/subman/Subman'
import Asked from '../../components/asked/Asked'
import Footer from '../../components/footer/Footer'
import Ready from '../../components/ready/Ready'

const Pro = () => {
	return (
		<div className='bg-gray-950 min-h-screen'>
			<div className='w-[1440px] m-auto flex flex-col'>
				<Header />
				<Subman />
				<Asked />
				<Ready />
				<Footer />
			</div>
		</div>
	)
}

export default Pro
