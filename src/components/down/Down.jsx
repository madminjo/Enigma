import React from 'react'

const Down = () => {
	return (
		<div className='flex items-center mt-16 flex-col  justify-center'>
			<div className='flex flex-col gap-6 py-18 items-center'>
				<h2 className='text-4xl text-white font-medium'>
					Download Enigma Code-ai
				</h2>
				<p className='text-xl text-gray-500 font-medium max-w-[1000px] text-center'>
					Transform your coding experience with our AI-powered programming
					assistant. Get started today by downloading Enigma Code-ai for your
					preferred platform.
				</p>
				<button className='btnF rounded-2xl border border-white py-3 px-12 text-white'>
					Download on Mac
				</button>
			</div>
			<img className='py-8 w-[1000px] h-[770px]' src='/unlock.png' alt='' />
		</div>
	)
}

export default Down
