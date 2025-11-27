import React from 'react'

const Touch = () => {
	const socialMedia = [
		{
			id: 1,
			name: 'Facebook',
			icon: '/facebook.svg',
		},
		{
			id: 2,
			name: 'Facebook',
			icon: '/facebook.svg',
		},
		{
			id: 3,
			name: 'Facebook',
			icon: '/facebook.svg',
		},
		{
			id: 4,
			name: 'Facebook',
			icon: '/facebook.svg',
		},
	]

	return (
		<div className='flex items-center mt-16 flex-col  justify-center'>
			<div className='flex flex-col gap-6 py-18 items-center'>
				<div className='flex flex-col items-center gap-1'>
					<h2 className='text-4xl text-white font-medium'>Get in Touch with</h2>
					<h2 className='text-4xl text-white font-medium'>Enigma Code-ai</h2>
				</div>
				<p className='text-xl text-gray-500 font-medium '>
					We're here to help you with any questions, feedback, or support you
					need. Reach out to us!
				</p>
			</div>
			<div className='flex gap-8'>
				<div className='bg-gray-800 p-8 rounded-lg flex flex-col gap-6'>
					<div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
						<label>
							<h2 className='text-white text-lg'>First Name</h2>
							<input
								type='text'
								placeholder='Please input'
								className='w-full border border-gray-700 rounded-md p-3 outline-none text-white'
							/>
						</label>

						<label>
							<h2 className='text-white text-lg'>Email Address</h2>
							<input
								type='email'
								placeholder='Please input'
								className='w-full border border-gray-700 rounded-md p-3 outline-none text-white'
							/>
						</label>
					</div>
					<div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
						<label>
							<h2 className='text-white text-lg'>Phone Number</h2>
							<input
								type='text'
								placeholder='+000'
								className='w-full border border-gray-700 rounded-md p-3 outline-none text-white'
							/>
						</label>

						<label>
							<h2 className='text-white text-lg'>Contact method</h2>
							<input
								type='text'
								placeholder='Support'
								className='w-full border border-gray-700 rounded-md p-3 outline-none text-white'
							/>
						</label>
					</div>
					<div>
						<label>
							<h2 className='text-white text-lg'>Message:</h2>
							<input
								type='text'
								placeholder='Hi! We are Lookscout...'
								className='w-full h-40 border border-gray-700 rounded-md p-3 outline-none text-white'
							/>
						</label>
					</div>
					<div className='flex items-center gap-3'>
						<div className='w-5 h-5 border border-gray-400 rounded-sm'></div>
						<h2 className='text-lg text-gray-500'>
							I agree with Lookscout Privacy Policy
						</h2>
					</div>
					<button className='btn w-[190px] bg-black text-white py-3 px-6 rounded-md'>
						Send Message
					</button>
				</div>

				<div className='flex flex-col gap-24'>
					<div className='max-w-[700px] flex flex-col gap-2'>
						<h2 className='text-2xl text-white'>
							Visit our office for in-person meetings and consultations. Please
							schedule an appointment in advance.
						</h2>
						<p className='text-base text-gray-500'>
							1234 Code Street, Tech City, TC 56789
						</p>
						<div className='flex items-center gap-4'>
							<img src='/email.svg' alt='' />
							<p className='text-white text-base'>+123-456-7890</p>
						</div>
						<div className='flex items-center gap-4'>
							<img src='/phone.svg' alt='' />
							<p className='text-white text-base'>support@enigmacodeai.com</p>
						</div>
					</div>
					<div className='flex flex-col'>
						<h2 className='text-2xl text-gray-500'>Social media</h2>
						<div className='flex gap-2 items-center'>
							{socialMedia.map(item => (
								<div key={item.id} className='flex items-center gap-4'>
									<img src={item.icon} alt={item.name} />
								</div>
							))}
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}

export default Touch
