import React from 'react'
import Header from '../../components/header/Header'
import Notf from '../../components/not/Not'

const NotFound = () => {
	return (
		<div
			className='min-h-screen bg-black'
			style={{
				backgroundImage: "url('/nofound.png')",
				backgroundSize: 'cover',
				backgroundPosition: 'center',
				backgroundRepeat: 'no-repeat',
			}}
		>
			<div className='w-[1440px] m-auto flex flex-col'>
				<Header />
				<Notf />
			</div>
		</div>
	)
}

export default NotFound
