import React from 'react'

const Our = () => {
	const technologies = [
		{
			id: 1,
			img: '/our/im1.png',
			title: 'AI-Powered Code Suggestions',
			text: 'Receive intelligent code suggestions as you type, helping you write better code faster.',
		},
		{
			id: 2,
			img: '/our/im2.png',
			title: 'Real-Time Error Detection',
			text: 'Automatically detect errors and potential issues in your code before running it.',
		},
		{
			id: 3,
			img: '/our/im3.png',
			title: 'Multi-Language Support',
			text: 'Work seamlessly with multiple programming languages inside a unified interface.',
		},
		{
			id: 4,
			img: '/our/im4.png',
			title: 'Automated Code Optimization',
			text: 'Improve performance with automatic optimization suggestions for cleaner, faster code.',
		},
	]

	return (
		<div className='flex items-center mt-16 flex-col  justify-center'>
			<div className='flex flex-col gap-22 py-18'>
				<div className='flex flex-col gap-4'>
					<h2 className='text-4xl text-white font-medium '>Our Technology </h2>
					<p className='text-base text-gray-500'>
						Enigma Code-ai leverages state-of-the-art AI and machine learning
						technologies to provide real-time code suggestions, error detection,
						and optimization tips. Our AI models are trained on vast amounts of
						code data, enabling them to understand context, anticipate issues,
						and offer precise solutions.
					</p>
				</div>
				<div className='flex flex-wrap justify-center px-7 gap-4 items-center'>
					{technologies.map(item => (
						<div
							className='bg-black rounded-2xl border border-gray-700 text-white p-8 flex flex-col gap-18'
							key={item.id}
						>
							<img className='w-[530px] h-[280px]' src={item.img} alt='' />
							<div className=' flex flex-col gap-4'>
								<h2>{item.title}</h2>
								<p className='text-gray-500 text-base max-w-[530px]'>
									{item.text}
								</p>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	)
}

export default Our
