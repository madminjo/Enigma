import React, { useState } from 'react'

const Asked = () => {
	const [activeId, setActiveId] = useState(null)
	const faqs = [
		{
			id: 1,
			question: 'What is Enigma Code-ai?',
			answer:
				'Enigma Code-ai is an advanced AI-powered code generation and assistance platform designed to help developers write, debug, and optimize code more efficiently.',
			img: '/asked/arrow.svg',
		},
		{
			id: 2,
			question: 'How does Enigma Code-ai work?',
			answer:
				'Enigma Code-ai utilizes state-of-the-art machine learning algorithms to analyze your coding patterns and provide real-time suggestions, code snippets, and debugging assistance.',
			img: '/asked/arrow.svg',
		},
		{
			id: 3,
			question: 'Is Enigma Code-ai compatible with all programming languages?',
			answer:
				'Enigma Code-ai supports a wide range of popular programming languages including Python, JavaScript, Java, C++, and more. We are continuously working to add support for additional languages.',
			img: '/asked/arrow.svg',
		},
		{
			id: 4,
			question: 'Is my code secure with Enigma Code-ai?',
			answer:
				'Yes, we prioritize the security and privacy of your code. Enigma Code-ai employs robust encryption and security protocols to ensure that your data remains confidential.',
			img: '/asked/arrow.svg',
		},
		{
			id: 5,
			question: 'What are the pricing plans for Enigma Code-ai?',
			answer:
				'We offer a variety of pricing plans to suit different needs, including a free tier with basic features and premium plans with advanced capabilities. Please visit our pricing page for more details.',
			img: '/asked/arrow.svg',
		},
	]

	const toggleFaq = id => {
		if (activeId === id) {
			setActiveId(null)
		} else {
			setActiveId(id)
		}
	}

	return (
		<div className='my-16 px-4'>
			<div className='text-center mb-10'>
				<h2 className='text-4xl font-medium text-white mb-4'>
					Frequently Asked Questions
				</h2>
				<p className='text-gray-400 max-w-2xl mx-auto'>
					Have questions about Enigma Code-ai? Here are some of the most common
					inquiries we receive from our users. If you don’t find the answer
					you’re looking for, feel free to contact us.
				</p>
			</div>

			<div className='max-w-3xl mx-auto flex flex-col gap-4'>
				{faqs.map(faq => (
					<div
						key={faq.id}
						className='mb-4 border-b border-gray-700 pb-4 px-6 cursor-pointer'
						onClick={() => toggleFaq(faq.id)}
					>
						<div className='flex justify-between items-center'>
							<h3 className='font-medium text-base text-white'>
								{faq.question}
							</h3>
							<img src={faq.img} alt='' className='w-5 h-5' />
						</div>
						{activeId === faq.id && (
							<p className='mt-2 text-gray-400'>{faq.answer}</p>
						)}
					</div>
				))}
			</div>
		</div>
	)
}

export default Asked
