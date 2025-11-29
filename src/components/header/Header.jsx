import { Link } from 'react-router-dom'
import './Header.scss'

const Header = () => {
	return (
		<div className='flex items-center justify-between py-8 px-12'>
			<div className='flex gap-2 font-bold'>
				<Link to='/' className='flex gap-2 font-bold'>
					<img width={32} height={32} src='/logo.svg' alt='' />
					<h2 className='text-white text-3xl'>Enigma-AI</h2>{' '}
				</Link>
			</div>
			<div className='navLink   py-2 px-8 rounded-4xl'>
				<ul className='flex items-center gap-8'>
					<Link to='/extension'>
						<li className='flex items-center gap-2 text-base text-white'>
							<img src='/navImg/Extension.svg' alt='' />
							Extension
						</li>
					</Link>
					<Link to='/features'>
						<li className='flex items-center gap-2 text-base text-white'>
							<img src='/navImg/Features.svg' alt='' />
							Features
						</li>
					</Link>
					<Link to='/pro'>
						<li className='flex items-center gap-2 text-base text-white'>
							<img src='/navImg/Pro.svg' alt='' />
							Pro <img width={35} height={35} src='/navImg/new.svg' alt='' />
						</li>
					</Link>
					<Link to='/developer'>
						<li className='flex items-center gap-2 text-base text-white'>
							<img src='/navImg/Developer.svg' alt='' />
							Developer
						</li>
					</Link>
					<li className='flex items-center gap-2 text-base text-white'>
						<img src='/navImg/Pages.svg' alt='' />
						Pages
					</li>
				</ul>
			</div>
			<Link to='/download' className='btns text-white text-base py-4  px-10 rounded-4xl'> Download App</Link>
		</div>
	)
}

export default Header
