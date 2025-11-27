import React from 'react'

const TilInput = () => {
	const carts = [
		{
			id: 1,
			img: '/tilInput/im1.png',
			title: 'Harnessing AI for Smarter Code Reviews',
			text: 'Explore how AI is transforming code reviews by automating error detection and enhancing code quality through intelligent analysis.',
			userImg: '/tilInput/user1.svg',
			user: 'Jane Doe',
			date: 'August 15, 2024',
			apps: '5 min read',
		},
		{
			id: 2,
			img: '/tilInput/im1.png',
			title: 'Boosting Productivity with Automated Refactoring',
			text: 'Learn how automated AI-powered refactoring tools help developers clean up code faster and maintain large codebases efficiently.',
			userImg: '/tilInput/user1.svg',
			user: 'Michael Scott',
			date: 'September 2, 2024',
			apps: '6 min read',
		},
		{
			id: 3,
			img: '/tilInput/im1.png',
			title: 'AI Tools That Speed Up Debugging',
			text: 'Discover how modern AI tools identify bugs, suggest fixes, and reduce debugging time for developers of all skill levels.',
			userImg: '/tilInput/user1.svg',
			user: 'Emily Clark',
			date: 'October 10, 2024',
			apps: '4 min read',
		},
		{
			id: 4,
			img: '/tilInput/im1.png',
			title: 'Enhancing Team Collaboration with Code Insights',
			text: 'See how AI-driven insights improve team workflows by highlighting code issues and offering real-time improvement suggestions.',
			userImg: '/tilInput/user1.svg',
			user: 'Robert Lee',
			date: 'November 1, 2024',
			apps: '7 min read',
		},
		{
			id: 5,
			img: '/tilInput/im1.png',
			title: 'AI-Assisted Code Optimization Techniques',
			text: 'Explore the latest approaches to optimize your code with AI, improving performance and reducing technical debt.',
			userImg: '/tilInput/user1.svg',
			user: 'Sarah Kim',
			date: 'December 5, 2024',
			apps: '5 min read',
		},
	]

	return (
		<div className='flex items-center mt-16 flex-col  justify-center'>
			<div className='flex flex-col gap-22 py-18'>
				<div className='flex flex-col gap-4 items-center max-w-[720px] text-center'>
					<h2 className='text-4xl text-white font-medium '>
						Insights, tips, and updates from the world of AI-powered coding.
					</h2>
					<p className='text-base text-gray-500'>
						Discover our top picks from the latest articles, offering valuable
						insights and expert tips.
					</p>
				</div>

				<div className='flex flex-col gap-4 items-center'>
					<div className='gap-4 flex '>
						<input
							className='outline-none bg-gray-800 border border-gray-700 rounded-2xl py-4 px-6 text-white w-[400px]'
							type='email'
							placeholder='email@email.com'
						/>
						<button className='btns text-white font-medium py-4 px-6 rounded-2xl'>
							Subscribe
						</button>
					</div>
					<p className='max-w-[500px] text-gray-600 text-base'>
						By submitting your email address, you agree to receive Enigma
						monthly newsletter. For more information, please read our privacy
						policy. You can always withdraw your consent.
					</p>
				</div>

				<div className='flex flex-col gap-13 items-center justify-center'>
					{carts.map(item => (
						<div
							key={item.id}
							className='border border-gray-700 py-6 px-4 flex flex-col gap-6 rounded-2xl'
						>
							<img className='w-[635px] h-[260px]' src={item.img} alt='' />
							<div>
								<h2 className='text-white font-medium text-2xl'>
									{item.title}
								</h2>
								<p className='max-w-[635px] text-gray-500'>{item.text}</p>
							</div>
							<div className='flex gap-4 items-center justify-between'>
								<div className='flex gap-4'>
									<img src={item.userImg} alt='' />
									<p className='text-lg text-white'>{item.user}</p>
								</div>
								<div className='flex  flex-col'>
									<p className='text-white '>{item.date}</p>
									<span className='text-white '>{item.apps}</span>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	)
}

export default TilInput
