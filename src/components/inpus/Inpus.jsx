import React from 'react'
import './Inpus.scss'

const Inpus = () => {
	return (
		<div className="w-full mt-24  pt-16 pb-10">
			<div className="max-w-[1440px] m-auto px-6 flex justify-between items-start">

				<div className="max-w-[500px] flex flex-col gap-4">
					<h2 className="text-white text-4xl font-bold">
						Subscribe to our newsletter
					</h2>
					<p className="text-gray-400 text-lg leading-relaxed">
						Get a summary of what we’ve shipped during the last month, behind the
						scenes updates, and team picks.
					</p>
				</div>

				<div className="max-w-[480px] flex flex-col gap-4">
					<div className="flex items-center rounded-xl p-2 gap-2">
						<input
							type="text"
							placeholder="Enter your email"
							className="muzIn flex-1 rounded-md text-white px-3 py-2 "
						/>
						<button className="bnt text-white px-6 py-2  font-semibold rounded-lg ">
							Subscribe
						</button>
					</div>

					<p className="text-gray-500 text-sm leading-relaxed">
						By submitting your email address, you agree to receive Enigma monthly newsletter. 
						For more information, please read our privacy policy. 
						You can always withdraw your consent.
					</p>
				</div>

			</div>
		</div>
	)
}

export default Inpus
