import React from 'react'

import Header from '../../components/header/Header'
import Footer from '../../components/footer/Footer'
import Abut from '../../components/abut/Abut'	
import Our from '../../components/our/Our'
import Meet from '../../components/meet/Meet'


const About = () => {
	return (
		<div className='bg-gray-950 min-h-screen'>
			<div className='w-[1440px] m-auto flex flex-col'>
				<Header />
				<Abut />
				<Our />
				<Meet />
				<Footer />
			</div>
		</div>
	)
}

export default About
