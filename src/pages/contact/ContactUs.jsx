import React from 'react'

import Header from '../../components/header/Header'
import Footer from '../../components/footer/Footer'
import Down from '../../components/down/Down'
import Asked from '../../components/asked/Asked'
import Touch from '../../components/touch/Touch'

const ContactUs = () => {
	return (
		<div className='bg-gray-950 min-h-screen'>
			<div className='w-[1440px] m-auto flex flex-col'>
				<Header />
				<Touch />
				<Asked />
				<Footer />
			</div>
		</div>
	)
}

export default ContactUs
