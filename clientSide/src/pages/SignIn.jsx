import { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Mountain } from 'lucide-react'
import Footer from '../components/layout/Footer'
import axios from 'axios'
import { AppContext } from '../context/AppContext'

export default function SignIn() {
	const navigate = useNavigate()
	const [notice, setNotice] = useState('')
	const [isLoading, setIsLoading] = useState(false)
	const {fetchUserDetails} = useContext(AppContext)


	const handleSubmit = async (event) => {
		event.preventDefault()
		setIsLoading(true)
		setNotice('')

		try {
			const formData = new FormData(event.target)

			const payload = {
				password: formData.get('password'),
				email: formData.get('email'),
				mobileNumber: formData.get('mobileNumber')
			}

			const response = await axios.post(
				`${import.meta.env.VITE_SERVER_URL}/api/auth/user/login`,
				payload,
				{
					withCredentials: true
				}
			)

			const user = await fetchUserDetails()
			console.log(user)
			
			if (user.role === 'admin') {
				navigate('/admin')
			} else {
				navigate('/account')
			}


			setNotice(response.data.message || 'Account login successfully!')
			event.target.reset()

		} catch (error) {
			console.error('Registration error:', error.response?.data || error.message)

			setNotice(
				error.response?.data?.message || 'Something went wrong. Please try again.'
			)
		} finally {
			setIsLoading(false)
		}
	}

	return (
		<>
			{isLoading && (
				<div
					className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
					role="status"
					aria-label="Submitting form"
				>
					<div className="h-12 w-12 animate-spin rounded-full border-4 border-white/40 border-t-white" />
				</div>
			)}
			<main className="signin-page">
				<Link to="/" className="back-link">
					<ArrowLeft size={16} /> Back home
				</Link>

				<section className="signin-card">
					<Link to="/" className="brand account-brand">
						<span className="brand-mark">
							<Mountain size={21} />
						</span>
						<span>
							PINE <i>&</i> HEARTH
							<small>MASHOBRA · HIMACHAL</small>
						</span>
					</Link>

					<span className="eyebrow">
						A WARM WELCOME BACK'
					</span>
					<h1>
						Come on <em>in.</em>
					</h1>
					<p>
						Sign in to find your stays and saved details.
					</p>

					<form onSubmit={handleSubmit}>

						<label>
							<input
								type='email'
								placeholder='you@example.com'
								autoComplete='email'
								name='email'
							/>
						</label>

						<div className="w-full flex items-center justify-center gap-2 text-sm text-gray-500">
							<div className="h-px w-full bg-gray-300" />
							<span>or</span>
							<div className="h-px w-full bg-gray-300" />
						</div>

						<label className="mt-2">

							<input
								type='tel'
								placeholder='+91 98765 43210'
								autoComplete='tel'
								name='mobileNumber'
							/>
						</label>

						<label>
							Password
							<input
								required
								minLength={8}
								type="password"
								placeholder='Your password'
								autoComplete='current-password'
								name='password'
							/>
						</label>

						<button type="submit" className="button button-dark signin-submit">
							LOGIN
							<ArrowRight size={16} />
						</button>
					</form>

					{notice && (
						<p className="auth-notice" role="status">
							{notice}
						</p>
					)}

					<p className="signin-foot">
						'New around here?
						<Link to={'/signup'}>
							'Create an account'
						</Link>
					</p>
					<p className="prototype-note">
						Authentication is a preview only. Connect an auth provider to enable account access.
					</p>
				</section>
			</main>
			<Footer />
		</>
	)
}
