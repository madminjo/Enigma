import React from 'react'

import Header from '../../components/header/Header'
import Footer from '../../components/footer/Footer'
import Meax from '../../components/meax/Meax'

const Detali = () => {
	return (
		<div className='bg-gray-950 min-h-screen'>
			<div className='w-[1440px] m-auto flex flex-col'>
				<Header />
				<Meax />
				<Footer />
			</div>
		</div>
	)
}

export default Detali
