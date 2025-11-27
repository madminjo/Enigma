import React from 'react'
import { useLocation } from 'react-router-dom'
import './Featurist.scss'

const Featurist = () => {
	const location = useLocation()
	return (
		<div className='flex items-center mt-16  justify-center'>
			<div className='flex flex-col  gap-8'>
				{location.pathname === '/features' ? (
					<div className='flex flex-col gap-6 py-18 items-center'>
						<h2 className='text-4xl text-white font-medium'>
							Discover the Powerful Features of Enigma Code-ai
						</h2>
						<p className='max-w-[850px] text-gray-400 text-base'>
							Unlock the full potential of your development workflow with our
							AI-powered programming assistant.
						</p>
						<button className='btnF rounded-2xl border border-white py-3 px-12 text-white'>Get Started</button>
					</div>
				) : (
					<div className='flex flex-col gap-6'>
						<h2 className='text-4xl text-white font-medium'>
							Features That Empower Your Development
						</h2>
						<p className='max-w-[850px] text-white text-base'>
							Our suite of features is designed to enhance every aspect of your
							development process. From writing code to debugging and
							optimizing, Enigma Code-ai provides you with the tools you need to
							succeed.
						</p>
					</div>
				)}
				<div className='flex flex-col items-center gap-2'>
					<div className='flex gap-2 items-center'>
						<img className='w-[850px]' src='/featurist/img1.png' alt='' />
						<div className='flex flex-col gap-2'>
							<img
								className='w-[380px] h-[340px]'
								src='/featurist/img2.png'
								alt=''
							/>
							<img
								className='w-[380px] h-[125px]'
								src='/featurist/img3.png'
								alt=''
							/>
						</div>
					</div>
					<div className='flex gap-2 items-center'>
						<img
							className='w-[410px] h-[305px]'
							src='/featurist/imgs1.png'
							alt=''
						/>
						<img
							className='w-[410px] h-[305px]'
							src='/featurist/imgs2.png'
							alt=''
						/>
						<img
							className='w-[410px] h-[305px]'
							src='/featurist/imgs3.png'
							alt=''
						/>
					</div>
				</div>
			</div>
		</div>
	)
}

export default Featurist
