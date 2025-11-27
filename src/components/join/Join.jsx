import React from 'react'
import './Join.scss'

const Join = () => {
	return (
		<div className='flex items-center mt-16 flex-col  justify-center'>
			<div className='flex flex-col gap-6 py-18 items-center'>
				<div className='flex flex-col items-center gap-1'>
					<h2 className='text-4xl text-white font-medium'>
						Join the Enigma Code-ai{' '}
					</h2>
					<h2 className='text-4xl text-white font-medium'>
						Developer Community
					</h2>
				</div>
				<div className='flex flex-col items-center gap-1'>
					<p className='text-xl text-gray-500 font-medium '>
						Contribute, collaborate, and innovate with our{' '}
					</p>
					<p className='text-xl text-gray-500 font-medium '>
						AI-powered programming ecosystem.
					</p>
				</div>
				<button className='btnF rounded-2xl border border-white py-3 px-12 text-white'>
					Get Started
				</button>
			</div>

			<div className='flex gap-12'>
				<div className='block1 rounded-2xl flex flex-col gap-20 py-8 px-7'>
					<img className='w-[550px]' src='/join/im1.png' alt='' />
					<div className='flex flex-col gap-8'>
						<h2 className='text-2xl text-white font-bold'>
							How to Get Involved
						</h2>
						<p className='text-base font-medium text-white max-w-[550px]'>
							Ready to dive in? Here’s how you can start contributing to the
							Enigma Code-ai developer community.
						</p>
						<button className='text-white text-xl font-medium flex gap-4'>
							Get Started <img src='/left.svg' alt='' />
						</button>
					</div>
				</div>
				<div className='block2 rounded-2xl flex flex-col gap-20 py-8 px-7'>
					<img className='w-[550px]' src='/join/im2.png' alt='' />
					<div className='flex flex-col gap-8'>
						<h2 className='text-2xl text-white font-bold'>
							Developer Resources
						</h2>
						<p className='text-base font-medium text-white max-w-[550px]'>
							Access a wealth of resources to support your development journey
							with Enigma Code-ai.
						</p>
						<button className='text-white text-xl font-medium flex gap-4'>
							Get Started <img src='/left.svg' alt='' />
						</button>
					</div>
				</div>
			</div>
		</div>
	)
}

export default Join
