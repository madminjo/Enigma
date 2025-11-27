import React from 'react'

const Footer = () => {
	const icons = [
		{ id: 1, src: '/footer/twe.svg' },
		{ id: 2, src: '/footer/github.svg' },
		{ id: 3, src: '/footer/x.svg' },
	]

	const Product = [
		{ id: 1, title: 'Extension' },
		{ id: 2, title: 'Features' },
		{ id: 3, title: 'Pro' },
		{ id: 4, title: 'Developer' },
		{ id: 5, title: 'Pages' },
	]

	return (
		<footer className='w-full mt-20 border-t border-gray-800 pt-10 pb-6'>
			<div className='max-w-[1440px] m-auto px-6 flex justify-between'>
				<div className='flex flex-col gap-4'>
					<h2 className='text-gray-300 text-2xl flex items-center gap-4 font-bold'>
						<img src='/logo.svg' alt='logo' className='w-10 h-10' />
						Enigma - AI
					</h2>

					<p className='text-gray-500 text-base max-w-[220px]'>
						Unlock Your Coding Potential with Enigma
					</p>

					<div className='flex gap-4 mt-4'>
						{icons.map(icon => (
							<img
								key={icon.id}
								src={icon.src}
								alt=''
								className='w-7 h-7 cursor-pointer hover:opacity-70 transition'
							/>
						))}
					</div>
				</div>

				<div className='flex gap-28'>
					<div>
						<h3 className='text-white text-xl font-semibold mb-4'>Product</h3>
						{Product.map(item => (
							<p
								key={item.id}
								className='text-gray-500 text-base mb-2 cursor-pointer hover:text-white transition'
							>
								{item.title}
							</p>
						))}
					</div>

					<div>
						<h3 className='text-white text-xl font-semibold mb-4'>Product</h3>
						{Product.map(item => (
							<p
								key={item.id}
								className='text-gray-500 text-base mb-2 cursor-pointer hover:text-white transition'
							>
								{item.title}
							</p>
						))}
					</div>
				</div>
			</div>

			<div className='flex items-center justify-center mt-12'>
				<img src='/Animation.png' alt='Animation' className='max-w-[1200px]' />
			</div>
		</footer>
	)
}

export default Footer
