import React from 'react'

import Header from '../../components/header/Header'
import Featurist from '../../components/featurist/Featurist'
import Superch from '../../components/superch/Superch'
import Footer from '../../components/footer/Footer'
import Ready from '../../components/ready/Ready'

const Features = () => {
	return (
		<div className='bg-gray-950 min-h-screen'>
			<div className='w-[1440px] m-auto flex flex-col'>
				<Header />
				<Featurist />
				<Superch />
				<Ready />
				<Footer />
			</div>
		</div>
	)
}

export default Features
