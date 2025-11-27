import React from 'react'

const Abut = () => {
	return (
		<div className='flex items-center mt-16 flex-col  justify-center'>
			<div className='flex flex-col gap-22 py-18 items-center'>
				<div className='flex flex-col items-center gap-12 py-4'>
					<img className='border-gray-500 rounded-2xl border p-7 bg-gray-900' src='/logo.svg' alt='' />
					<h2 className='text-white text-4xl font-medium'>About Enigma Code-ai</h2>
					<p className='text-gray-500 text-base font-medium'>
						Transforming the way you code with innovative AI-powered solutions.
					</p>
				</div>
				<img className='w-[1200px] h-[750px]' src='/ab.png' alt='' />
				<div className='flex flex-col gap-6 items-center'>
					<h2 className='text-2xl text-gray-300 font-medium'>Our Mission</h2>
					<p className='text-base text-gray-500 max-w-[800px] text-center'>
						At Enigma Code-ai, our mission is to revolutionize the programming
						experience by integrating cutting-edge artificial intelligence into
						every aspect of software development. We aim to empower developers
						with intelligent tools that enhance productivity, reduce errors, and
						foster innovation.
					</p>
				</div>
			</div>
		</div>
	)
}

export default Abut
