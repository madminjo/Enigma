import React from 'react'

import Header from '../../components/header/Header'
import Footer from '../../components/footer/Footer'
import TilInput from '../../components/tilInput/TilInput'

const Blog = () => {
	return (
		<div className='bg-gray-950 min-h-screen'>
			<div className='w-[1440px] m-auto flex flex-col'>
				<Header />
				<TilInput />
				<Footer />
			</div>
		</div>
	)
}

export default Blog
