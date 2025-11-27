import React from 'react'

import Header from '../../components/header/Header'
import Unlock from '../../components/unlock/Unlock'
import Leaders from '../../components/leaders/Leaders'
import Featurist from '../../components/featurist/Featurist'
import Superch from '../../components/superch/Superch'
import Subman from '../../components/subman/Subman'
import Asked from '../../components/asked/Asked'
import Footer from '../../components/footer/Footer'
import Ready from '../../components/ready/Ready'
import Inpus from '../../components/inpus/Inpus'

const Home = () => {
	return (
		<div className='bg-gray-950 min-h-screen'>
			<div className='w-[1440px] m-auto flex flex-col'>
				<Header />
				<Unlock />
				<Leaders />
				<Featurist />
				<Superch />
				<Subman />
				<Asked />
				<Ready />
				<Inpus />
				<Footer />
			</div>
		</div>
	)
}

export default Home
