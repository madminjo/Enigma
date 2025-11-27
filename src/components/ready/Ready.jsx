import React from 'react'
import './Ready.scss'

const Ready = () => {
	return (
		<div>
			<div className='flex flex-col justify-center items-center gap-6 py-20'>
				<h2 className='text-white text-4xl font-medium'>Ready for take-off?</h2>
				<p className='text-base text-gray-400 font-medium'>
					Download the Enigma app and start taking your productivity to new
					heights.
				</p>
				<div className='justify-center flex items-center'>
					<button className='buttonss flex gap-3 justify-center w-[260px] py-3 px-13 items-center rounded-2xl text-white'>
						Upgrade Now <img src='/left.svg' alt='' />
					</button>
				</div>
			</div>
		</div>
	)
}

export default Ready
