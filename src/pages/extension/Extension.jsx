import React from 'react'

import Header from '../../components/header/Header'
import Footer from '../../components/footer/Footer'
import Enigma from '../../components/enigma/Enigma'
import Environmentss from '../../components/environmentss/Environmentss'
import Popular from '../../components/popular/Popular'



const Extension = () => {
	return (
		<div className='bg-gray-950 min-h-screen'>
			<div className='w-[1440px] m-auto flex flex-col'>
				<Header />
				<Enigma	/>
				<Environmentss />
				<Popular />
				<Footer />
			</div>
		</div>
	)
}

export default Extension


