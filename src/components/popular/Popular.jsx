import React from 'react'
import './Popular.scss'

const Popular = () => {
	const popularExtensions = [
		{
			id: 1,
			img: '/pops/brew.svg',
			title: 'Brew',
			dow: '/pops/dow.svg',
			dowTile: '10M+',
			text: 'The missing package manager for macOS (or Linux). Simplifies the installation of software.',
			ins: 'Install Extension',
			icon: '/pops/icon.svg',
		},
		{
			id: 2,
			img: '/pops/brew.svg',
			title: 'Docker',
			dow: '/pops/dow.svg',
			dowTile: '8M+',
			text: 'A containerization platform that simplifies application deployment and environment management.',
			ins: 'Install Extension',
			icon: '/pops/icon.svg',
		},
		{
			id: 3,
			img: '/pops/brew.svg',
			title: 'Postman',
			dow: '/pops/dow.svg',
			dowTile: '12M+',
			text: 'A powerful API platform used for creating, testing, and documenting APIs efficiently.',
			ins: 'Install Extension',
			icon: '/pops/icon.svg',
		},
		{
			id: 4,
			img: '/pops/brew.svg',
			title: 'GitLens',
			dow: '/pops/dow.svg',
			dowTile: '15M+',
			text: 'Enhances Git capabilities with advanced blame, history insights, and repository visualization.',
			ins: 'Install Extension',
			icon: '/pops/icon.svg',
		},
		{
			id: 5,
			img: '/pops/brew.svg',
			title: 'Prettier',
			dow: '/pops/dow.svg',
			dowTile: '20M+',
			text: 'An opinionated code formatter that ensures consistent style across your project.',
			ins: 'Install Extension',
			icon: '/pops/icon.svg',
		},
		{
			id: 6,
			img: '/pops/brew.svg',
			title: 'ESLint',
			dow: '/pops/dow.svg',
			dowTile: '18M+',
			text: 'A static analysis tool that helps identify and fix problematic JavaScript patterns.',
			ins: 'Install Extension',
			icon: '/pops/icon.svg',
		},
		{
			id: 7,
			img: '/pops/brew.svg',
			title: 'Live Server',
			dow: '/pops/dow.svg',
			dowTile: '14M+',
			text: 'Enables real-time browser reloads for fast and efficient front-end development.',
			ins: 'Install Extension',
			icon: '/pops/icon.svg',
		},
		{
			id: 8,
			img: '/pops/brew.svg',
			title: 'Tailwind IntelliSense',
			dow: '/pops/dow.svg',
			dowTile: '7M+',
			text: 'Provides autocompletion, color previews, and design productivity features for Tailwind CSS.',
			ins: 'Install Extension',
			icon: '/pops/icon.svg',
		},
		{
			id: 9,
			img: '/pops/brew.svg',
			title: 'Material Icon Theme',
			dow: '/pops/dow.svg',
			dowTile: '22M+',
			text: 'A popular icon pack that enhances your editor with colorful, modern and intuitive file icons.',
			ins: 'Install Extension',
			icon: '/pops/icon.svg',
		},
	]

	return (
		<div className='py-25 flex  justify-center flex-col mt-25 '>
			<div className='ml-8'>
				<h2 className='text-white text-2xl  font-medium'>Popular Extensions</h2>
				<p className='text-gray-500'>
					Explore some of the most popular extensions that developers love to
					use alongside Enigma Code-ai.
				</p>
			</div>
			<div className='flex flex-wrap gap-8 justify-center mt-8 mb-16'>
				{popularExtensions.map(item => (
					<div
						key={item.id}
						className='bg-gray-900 flex flex-col gap-12 mt-8  py-8 px-4 rounded-2xl'
					>
						<div className='flex justify-between'>
							<div className='flex items-center gap-4'>
								<img className='w-8 h-8' src={item.img} alt={item.id} />
								<h2 className='text-xl text-white'>{item.title}</h2>
							</div>
							<div className='flex items-center gap-2 text-base text-gray-500'>
								<img src={item.dow} alt='' />
								<h3>{item.dowTile}</h3>
							</div>
						</div>
						<p className='text-gray-500 text-xl w-[400px]'>{item.text}</p>
						<div>
							<button className='buts flex gap-4 items-center  py-2 px-4 rounded-lg'>
								{item.ins}
								<img src={item.icon} alt='' />
							</button>
						</div>
					</div>
				))}
			</div>
		</div>
	)
}

export default Popular
