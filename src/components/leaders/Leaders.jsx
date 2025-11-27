import React from 'react'

const Leaders = () => {
	const arr1 = [
		{
			id: 1,
			img: '/leds/amazon.svg',
		},
		{
			id: 3,
			img: '/leds/apple.svg',
		},
		{
			id: 5,
			img: '/leds/youtube.svg',
		},
		{
			id: 7,
			img: '/leds/figma.svg',
		},
	]

	const arr2 = [
		{
			id: 2,
			img: '/leds/google.svg',
		},
		{
			id: 4,
			img: '/leds/x.svg',
		},
		{
			id: 6,
			img: '/leds/vercel.svg',
		},
		{
			id: 8,
			img: '/leds/airbnb.svg',
		},
	]

	return (
		<div className='my-[60px] m-auto'>
			<div className='flex flex-col items-center gap-5'>
				<h2 className='text-gray-400 text-2xl '>Trusted By Industry Leaders</h2>
				<div className=' flex flex-col gap-8'>
					<div className='flex gap-28 items-center'>
						{arr1.map(item => (
							<img key={item.id} src={item.img} alt={item.img} />
						))}
					</div>

					<div className='flex  gap-28 items-center'>
						{arr2.map(item => (
							<img key={item.id} src={item.img} alt={item.img} />
						))}
					</div>
				</div>
			</div>
		</div>
	)
}

export default Leaders
