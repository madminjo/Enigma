import React from 'react'

const Environmentss = () => {
	const environments = [
		{
			id: 1,
			img: '/environments/vscode.svg',
			title: 'Visual Studio Code (VS Code)',
			text: 'Access all core features including intelligent code completion, real-time debugging, and optimization suggestions.',
		},
		{
			id: 2,
			img: '/environments/pycharm.svg',
			title: 'PyCharm',
			text: 'Experience advanced Python development tools with smart refactoring, inspections, and integrated debugging.',
		},
		{
			id: 3,
			img: '/environments/subbmi.svg',
			title: 'WebStorm',
			text: 'Enhance your JavaScript and TypeScript workflow with powerful navigation, error detection, and code automation.',
		},
		{
			id: 4,
			img: '/environments/intellij.svg',
			title: 'IntelliJ IDEA',
			text: 'Work efficiently with enterprise-level Java development tools, productivity features, and deep code analysis.',
		},
		{
			id: 5,
			img: '/environments/pycharm.svg',
			title: 'Neovim',
			text: 'Maximize productivity with a lightweight, keyboard-driven environment enhanced by plugins and AI-assisted coding.',
		},
		{
			id: 6,
			img: '/environments/vscode.svg',
			title: 'Android Studio',
			text: 'Build and debug Android applications with advanced tools, layout preview, and integrated performance profiling.',
		},
	]

	return (
		<div className='flex items-center mt-16  justify-center flex-col gap-6 '>
			<div>
				<div className='ml-8'>
					<h2 className='text-white text-2xl  font-medium'>
						Supported Development Environments
					</h2>
					<p className='text-gray-500'>Our extension is compatible with a wide range of popular IDEs to ensure a seamless coding experience, no matter your preference.</p>
				</div>
				<div className='flex flex-wrap items-center justify-center gap-8'>
					{environments.map(item => (
						<div
							key={item.id}
							className='bg-gray-900 flex flex-col items-center gap-4 mt-8  py-8 px-4 rounded-2xl'
						>
							<img
								className='w-[50px] h-[50px]'
								src={item.img}
								alt={item.title}
							/>
							<h3 className='text-xl text-white font-medium'>{item.title}</h3>
							<p className='text-gray-500 text-center max-w-[400px]'>
								{item.text}
							</p>
						</div>
					))}
				</div>
			</div>
		</div>
	)
}

export default Environmentss
