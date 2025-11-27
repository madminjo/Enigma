import React from 'react'
import { Routes, Route } from 'react-router-dom'

import AppContext from './context'

import Home from './pages/Home/Home'
import NotFound from './pages/notFound/NotFound'
import Extension from './pages/extension/Extension'
import Features from './pages/Features/Features'
import Pro from './pages/Pro/Pro'
import Developer from './pages/Developer/Developer'
import Download from './pages/Download/Download'
import About from './pages/About/About'
import ContactUs from './pages/contact/ContactUs'
import Blog from './pages/blog/Blog'
import Detali from './pages/detali/Detali'

const App = () => {


	return (
		<AppContext.Provider value={{}}>
			<Routes>
				<Route path='/' element={<Home />} />
				<Route path='/extension' element={<Extension />} />
				<Route path='/features' element={<Features />} />
				<Route path='/pro' element={<Pro />} />
				<Route path='/developer' element={<Developer/>} />
				<Route path='/download' element={<Download/>} />
				<Route path='/about' element={ <About/> } />
				<Route path='/contact' element={ <ContactUs /> } />
				<Route path='/blog' element={ <Blog /> } />
				<Route path='/detali' element={<Detali	/>} />
				<Route path='*' element={<NotFound />} />
			</Routes>
		</AppContext.Provider>
	)
}

export default App
