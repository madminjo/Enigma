import React from 'react'
import './Unlock.scss'


const Unlock = () => {
	return (
		<div className='flex items-center mt-16  justify-center'>
			<div className='flex flex-col gap-14 translate-x-12'>
				<h2 className='Untitle max-w-[520px] text-5xl font-medium text-white'>
					Unlock Your Coding Potential with Enigma <span>Code-ai</span>{' '}
				</h2>
				<p className='max-w-[470px] text-white text-base'>
					Learn coding and design with Enigma-AI, your ultimate destination for
					mastering the art of creating stunning designs and building powerful
					applications.
				</p>
				<div className='flex gap-4'>
					<button className='btn1s py-3 px-12 rounded-4xl'>Get Started</button>
					<button className='btn2s py-3 px-16 flex text-base text-white rounded-4xl gap-4'>Get Started <img src="/left.svg" alt="" /> </button>
				</div>
			</div>
			<div className='image translate-x-15'>
				<img className='w-[800px] h-[650px]' src='/unlock.png' alt='' />
			</div>
		</div>
	)
}


 
export default Unlock
