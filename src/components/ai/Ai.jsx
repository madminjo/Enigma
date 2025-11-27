import React from 'react'

const Ai = () => {
	return (
		<div className='flex  mt-16 flex-col  justify-center'>
			<div className='flex flex-col  gap-6 py-18'>
				<div className='flex flex-col gap-4'>
					<h2 className='text-4xl text-white font-medium'>
						Enigma Code-ai Ecosystem
					</h2>
					<p className='text-base text-gray-500'>
						Enigma Code-ai is more than just a tool—it's a comprehensive
						ecosystem designed to support your entire development journey.
					</p>
				</div>
				<div className='flex flex-col gap-4 items-center justify-center'>
					<div className='flex gap-4'>
						<img className='w-[680px] h-[490px]' src='/ai/img1.png' alt='' />
						<img className='w-[490px] h-[490px]' src="/ai/img2.png" alt="" />
					</div>
					<div className='flex gap-4'>
						<img className='w-[390px] h-[318px]' src="/ai/gs1.png" alt="" />
						<img className='w-[790px] h-[318px]' src="/ai/gs2.png" alt="" />
					</div>
					<div className='flex gap-4'>
						<img className='w-[590px] h-[360px]' src="/ai/mg1.png" alt="" />
						<img className='w-[590px] h-[360px]' src="/ai/mg2.png" alt="" />
					</div>
				</div>
			</div>
		</div>
	)
}

export default Ai
