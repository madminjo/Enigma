import React from 'react'
import './Subman.scss'

const Subman = () => {
	return (
		<div className='my-[60px] m-auto justify-center'>
			<div className='flex flex-col gap-10 justify-center items-center'>
				<div className='flex flex-col gap-4 max-w-[800px]'>
					<h2 className='text-4xl text-white text-center font-medium'>
						Choose the Plan That’s Right for You
					</h2>
					<p className='text-center text-base text-gray-400'>
						The core of Enigma is free, including more than 1000 extensions.
						Purchase the Pro Plan to unlock a new level of productivity with AI,
						Cloud Sync and much more!
					</p>
				</div>
				<div className='flex gap-2'>
					<button className='py-4 px-10 text-white text-base bg-gray-500 rounded-4xl'>
						Monthly
					</button>
					<button className='py-4 px-10 text-white text-base bg-gray-500 rounded-4xl'>
						Yearly
					</button>
				</div>
				<div className='flex justify-center items-center'>
					<div className='block1s translate-x-12 border border-gray-600 rounded-2xl py-8 pr-12 pl-9 flex flex-col gap-8 bg-gray-900'>
						<div className='flex flex-col gap-6'>
							<h3 className='text-2xl text-white font-medium'>Free</h3>
							<p className='text-gray-400 max-w-[390px]'>
								Everything you need to supercharge your productivity.
							</p>
							<span className='text-4xl flex items-center gap-2 text-white'>
								$0 <span className='text-base text-gray-4001'>/ month</span>
							</span>
						</div>
						<div className='border w-90 border-gray-800'></div>
						<div className='flex flex-col gap-4'>
							<h2 className='text-gray-400'>What’s included</h2>
							<div className='flex flex-col gap-4'>
								<div className='flex gap-4 text-gray-400'>
									<img width={18} height={18} src='/truee.svg' alt='' />
									Everything in Free
								</div>
								<div className='flex gap-4 text-gray-400'>
									<img width={18} height={18} src='/truee.svg' alt='' />
									More than 1000 Extensions
								</div>
								<div className='flex gap-4 text-gray-400'>
									<img width={18} height={18} src='/truee.svg' alt='' />
									Custom Extensions
								</div>
								<div className='flex gap-4 text-gray-400'>
									<img width={18} height={18} src='/truee.svg' alt='' />
									Developer Tools
								</div>
							</div>
						</div>
						<div className='justify-center flex items-center'>
							<button className='buttons flex gap-3 justify-center w-[260px] py-3 px-13 items-center rounded-2xl text-white'>
								Download Now <img src='/left.svg' alt='' />
							</button>
						</div>
					</div>
					<div className='block2s z-8 border-blue-400 border-4 rounded-2xl p-8 flex flex-col gap-8 bg-gray-900'>
						<div className='flex flex-col gap-6'>
							<h3 className='text-2xl text-blue-400 font-medium'>Pro</h3>
							<p className='text-gray-400 max-w-[390px]'>
								Unlock a new level of your personal productivity.
							</p>
							<div className='flex gap-4 items-center'>
								<span className='text-4xl flex items-center gap-2 text-white'>
									$8 <span className='text-base text-gray-4001'>/ month</span>
								</span>
								<button className='text-white py-1 px-3 bg-green-400 rounded-4xl items-center flex justify-center'>
									-20%
								</button>
							</div>
						</div>
						<div className='border w-90 border-gray-800'></div>
						<div className='flex flex-col gap-4'>
							<h2 className='text-gray-400'>What’s included</h2>
							<div className='flex flex-col gap-4'>
								<div className='flex gap-4 text-gray-400'>
									<img width={18} height={18} src='/true.svg' alt='' />
									Everything in Free
								</div>
								<div className='flex gap-4 text-gray-400'>
									<img width={18} height={18} src='/true.svg' alt='' />
									More than 1000 Extensions
								</div>
								<div className='flex gap-4 text-gray-400'>
									<img width={18} height={18} src='/true.svg' alt='' />
									Custom Extensions
								</div>
								<div className='flex gap-4 text-gray-400'>
									<img width={18} height={18} src='/true.svg' alt='' />
									Developer Tools
								</div>
								<div className='flex gap-4 text-gray-400'>
									<img width={18} height={18} src='/true.svg' alt='' />
									Developer Tools
								</div>
								<div className='flex gap-4 text-gray-400'>
									<img width={18} height={18} src='/true.svg' alt='' />
									Developer Tools
								</div>

								<div className='flex gap-4 text-gray-400'>
									<img width={18} height={18} src='/true.svg' alt='' />
									Developer Tools
								</div>
							</div>
						</div>

						<div className='flex -4 items-center justify-around'>
							<button className='w-[25px] h-[25px] border rounded-xs border-gray-800'></button>
							<h2 className='text-white text-xl'>Include GPT-4</h2>
							<p className='text-gray-400'>+ $8 / month</p>
						</div>

						<div className='justify-center flex items-center'>
							<button className='buttons flex gap-3 justify-center w-[260px] py-3 px-13 items-center rounded-2xl text-white'>
								Upgrade Now <img src='/left.svg' alt='' />
							</button>
						</div>
					</div>
					<div className='block3s -translate-x-8 border border-gray-600 rounded-2xl py-8 pl-18 flex flex-col gap-8 bg-gray-900'>
						<div className='flex flex-col gap-6'>
							<h3 className='text-2xl text-white font-medium'>Team</h3>
							<p className='text-gray-400 max-w-[390px]'>
								Everything you need to supercharge your productivity.
							</p>
							<div className='flex gap-4 items-center'>
								<span className='text-4xl flex items-center gap-2 text-white'>
									$10 <span className='text-base text-gray-4001'>/ month</span>
								</span>
								<button className='text-white py-1 px-3 bg-green-400 rounded-4xl items-center flex justify-center'>
									-20%
								</button>
							</div>
						</div>
						<div className='border w-90 border-gray-800'></div>
						<div className='flex flex-col gap-4'>
							<h2 className='text-gray-400'>What’s included</h2>
							<div className='flex flex-col gap-4'>
								<div className='flex gap-4 text-gray-400'>
									<img width={18} height={18} src='/truee.svg' alt='' />
									Everything in Free
								</div>
								<div className='flex gap-4 text-gray-400'>
									<img width={18} height={18} src='/truee.svg' alt='' />
									More than 1000 Extensions
								</div>
								<div className='flex gap-4 text-gray-400'>
									<img width={18} height={18} src='/truee.svg' alt='' />
									Custom Extensions
								</div>
								<div className='flex gap-4 text-gray-400'>
									<img width={18} height={18} src='/truee.svg' alt='' />
									Developer Tools
								</div>
							</div>
						</div>
						<div className='justify-center flex items-center'>
							<button className='buttons flex gap-3 justify-center w-[260px] py-3 px-13 items-center rounded-2xl text-white'>
								Upgrade Now <img src='/left.svg' alt='' />
							</button>
						</div>
					</div>
				</div>
				<div className=' rounded-2xl border bg-gray-900 py-4 px-5 border-gray-900 flex items-center gap-4'>
					<h3 className='text-gray-700 text-base'>Want enterprise features?</h3>{' '}
					<h4 className='text-gray-600 text-base'>Tell us more</h4>{' '}
					<img src='/left.svg' alt='' />
				</div>
			</div>
		</div>
	)
}

export default Subman
