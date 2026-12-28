import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Mountain } from 'lucide-react'
import Footer from '../components/layout/Footer'
import axios from 'axios'

export default function SignUp() {
    const navigate = useNavigate()
    const [notice, setNotice] = useState('')
    const [isLoading, setIsLoading] = useState(false)

    const handleSubmit = async (event) => {
        event.preventDefault()
        setIsLoading(true)
        setNotice('')

        try {
            const formData = new FormData(event.target)

            const payload = {
                userName: formData.get('userName'),
                password: formData.get('password'),
                email: formData.get('email'),
                mobileNumber: formData.get('mobileNumber')
            }

            const response = await axios.post(
                `${import.meta.env.VITE_SERVER_URL}/api/auth/user/register`,
                payload,
                {
                    withCredentials: true
                }
            )
            
            navigate('/account')

            setNotice(response.data.message || 'Account created successfully!')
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
                        <span /> 'YOUR MOUNTAIN STORY STARTS HERE'
                    </span>
                    <h1>
                        Make it <em>yours.</em>
                    </h1>
                    <p>
                        Create an account to keep your mountain moments close.
                    </p>

                    <form onSubmit={handleSubmit}>
                        <label>
                            Full name
                            <input required type="text" placeholder="Your name" autoComplete="name" name='userName' />
                        </label>

                        <label>
                            <input
                                required
                                type='email'
                                placeholder='email'
                                autoComplete='email'
                                name='email'
                            />
                        </label>
                        {/* mobile Number */}
                        <label>
                            <input
                                required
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
                                placeholder='Create a password'
                                autoComplete='new-password'
                                name='password'
                            />
                        </label>

                        <button type="submit" className="button button-dark signin-submit">
                            Create account{' '}
                            <ArrowRight size={16} />
                        </button>
                    </form>

                    {notice && (
                        <p className="auth-notice" role="status">
                            {notice}
                        </p>
                    )}

                    <p className="signin-foot">
                        Already have an account?
                        <Link to={'/signin'}>
                            'sign in to your account'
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
