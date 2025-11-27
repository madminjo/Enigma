import React from 'react'

const Meet = () => {
	const teamMembers = [
		{
			id: 1,
			img: '/meet/im1.png',
			name: 'Alice Johnson',
			role: 'Lead Developer',
		},
		{
			id: 2,
			img: '/meet/im1.png',
			name: 'Michael Smith',
			role: 'Backend Engineer',
		},
		{
			id: 3,
			img: '/meet/im1.png',
			name: 'Sofia Martinez',
			role: 'Frontend Developer',
		},
		{
			id: 4,
			img: '/meet/im1.png',
			name: 'David Kim',
			role: 'Product Designer',
		},
		{
			id: 5,
			img: '/meet/im1.png',
			name: 'Emma Brown',
			role: 'Project Manager',
		},
		{
			id: 6,
			img: '/meet/im1.png',
			name: 'Liam Wilson',
			role: 'QA Engineer',
		},
	]

	return (
		<div className='flex items-center mt-16 flex-col  justify-center'>
			<div className='flex flex-col gap-22 py-18'>
				<div className='flex flex-col gap-4'>
					<h2 className='text-4xl text-white font-medium '>Meet Our Team </h2>
					<p className='text-base text-gray-500'>
						Behind Enigma Code-ai is a diverse and talented team dedicated to
						making your coding experience exceptional. Get to know the people
						who are driving innovation and support at Enigma Code-ai.
					</p>
				</div>
				<div className='flex flex-wrap justify-center items-center  gap-8'>
					{teamMembers.map(item => (
						<div className='gap-8 flex flex-col' key={item.id}>
							<img
								className='w-[395px] h-[510px]'
								src={item.img}
								alt={item.name}
							/>
							<div className='flex flex-col'>
								<h2 className='text-2xl text-white font-medium'>{item.name}</h2>
							<p className='text-base text-gray-500'>{item.role}</p>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	)
}

export default Meet
