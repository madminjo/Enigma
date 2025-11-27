import React from 'react'

const Superch = () => {
const arr1 = [
  {
    id: 1,
    img: '/superch/sup1.png'
  },
  {
    id: 2,
    img: '/superch/sup2.png'
  },
  {
    id: 3,
    img: '/superch/sup3.png'
  },
];

	
	return (
		<div className='flex items-center mt-16  justify-center'>

			<div className='flex flex-col items-center gap-8'>
				<div className='flex flex-col text-center gap-6'>
					<h2 className='text-4xl text-white font-medium'>Supercharge your workflow.</h2>
					<p className='text-white text-base max-w-[800px]'>Stay ahead of the competition by quickly identifying trends and patterns in your data with our innovative algorithms.</p>
				</div>
				<div>
					<img className='w-[635px] h-[650px]' src="/superch/code1.png" alt="" />
				</div>
				<div className='flex items-center gap-8'>
					{
						arr1.map((item) => (
							<img width={390} height={210} src={item.img} alt="" />
						))
					}
				</div>
			</div>

		</div>
	)
}

export default Superch