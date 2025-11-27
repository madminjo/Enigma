import React from 'react'
import { Link } from 'react-router-dom'
import './Not.scss'

const Notf = () => {
	return (
		<div>
			<div className='flex flex-col justify-center items-center gap-4'>
				<h2 className='text-gray-200 text-[404px] font-bold'>404</h2>
				<h3 className='text-gray-200 text-5xl font-medium'>
					PAGE NOT FOUND !!
				</h3>
				<Link to="/" className='btn flex gap-4 text-white text-base py-4  px-10 rounded-2xl'>Back to homepage <img src="/left.svg" alt="" /></Link>
			</div>
		</div>
	)
}

export default Notf
