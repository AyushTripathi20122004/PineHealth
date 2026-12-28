import React, { useContext, useRef, useState } from 'react'
import { Mountain, ArrowRight, ArrowUpRight, Mail, Pen, CalendarCheck, Heart, Settings, ChevronRight, LogOut, SquareArrowRightExit } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { AppContext } from '../../context/AppContext'

const UserAccount = ({ userDetails, isLoggedIn, setIsLoggedIn, Totalbookings }) => {
    const navigate = useNavigate()
    const {setUserDetails}= useContext(AppContext)
    
    const userImageInput = useRef(null)

    const handleLogout = async () => {
        try {
            const response = await axios.post(`${import.meta.env.VITE_SERVER_URL}/api/auth/user/logout`,{}, { withCredentials: true })
            if (response.status === 200) {
                navigate("/")
                setIsLoggedIn(false)
                setUserDetails(null)
            }
        } catch (error) {
            console.error('Error logging out:', error)
        }
    }

    const [profileImage, setProfileImage] = useState(null)
    const [previewProfileImage, setPreviewProfileImage] = useState(null)
    const [isProfileImageUploading, setIsProfileImageUploading] = useState(false)

    const handleProfileImage = async (file) => {
        if (!file) return

        setProfileImage(file)
        setPreviewProfileImage(URL.createObjectURL(file))//copy the url of file from the desktop and show on the avatar untile the file upload
        setIsProfileImageUploading(true)

        try {
            const formData = new FormData()
            formData.append('profileImage', file)

            await axios.post(
                `${import.meta.env.VITE_SERVER_URL}/api/user/profile/image`,
                formData,
                {
                    withCredentials: true
                }
            )
        } catch (error) {
            console.error(error)
        } finally {
            setIsProfileImageUploading(false)
        }
    }

    return (
        <div className={`p-4 font-serif ${isLoggedIn ? 'block' : 'hidden'}`}>

            <div className="flex flex-col items-center justify-center">
                <div className='relative h-fit w-fit'>
                    <div className="account-avatar-image h-45 outline-2 outline-white w-45 border border-black/10 rounded-full overflow-hidden">
                        <img
                            src={previewProfileImage || userDetails?.data?.profileImage}
                            alt="Profile"
                            className='h-full w-full object-center object-cover'
                        />
                    </div>

                    {/* image change btn */}
                    <input
                        ref={userImageInput}
                        type="file"
                        name="profileImage"
                        id="profileImage"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                            const file = e.target.files[0]
                            if (file) {
                                handleProfileImage(file)
                            }
                        }}
                    />
                    <div onClick={() => userImageInput.current?.click()} className='h-fit w-fit absolute right-3 bottom-0 p-2 bg-white border border-black/40 rounded-full overflow-hidden'>
                        <Pen size={14} strokeWidth={3} />
                    </div>
                </div>

                {isProfileImageUploading && (
                    <div className="mt-3 flex items-center gap-2 text-sm" role="status" aria-live="polite">
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-black/20 border-t-black" />
                        <span>Uploading profile image...</span>
                    </div>
                )}
            </div>

            {/* user name and email */}
            <div className='mt-4 flex flex-col items-center gap-1'>
                <h1 className='text-center text-5xl '>{userDetails?.data?.userName || 'User'}</h1>
                <div className='flex  font-serif items-center text-lg gap-2 justify-center'>
                    <Mail size={16} strokeWidth={3} />
                    <h2>{userDetails?.data?.email || 'user@example.com'}</h2>
                </div>
            </div>

            <div className="mt-8 grid py-4 grid-cols-3 items-center rounded-2xl bg-black/5">
                <div className="flex flex-col items-center gap-2 p-4 text-center">
                    <CalendarCheck size={18} />
                    <span className="text-lg ">{Totalbookings?.length}</span>
                    <span>My bookings</span>
                </div>
                <div className="flex flex-col items-center gap-2 border-l border-black/15 p-4 text-center">
                    <Heart size={18} fill='black' />
                    <span className="text-lg ">0</span>
                    <span>Wishlist</span>
                </div>
                <div className="flex flex-col items-center gap-2 border-l border-black/15 p-4 text-center">
                    <Settings size={18} />
                    <span>Account settings</span>
                </div>
            </div>

            <div className='flex items-center justify-center mt-8'>
                <button className=' py-3 px-20 gap-4 hover:shadow-[0_8px_8px_rgba(0,0,0,0.1)] transition-all duration-300  border-2 border-black rounded-full flex items-center justify-center '>
                    <h1>
                        Update Profile
                    </h1>
                    <ArrowRight size={18} />
                </button>
            </div>

            <div className="mt-8 flex flex-col gap-1">
                <Link to="/bookings" className="flex items-center hover:bg-black/5 transition-all duration-300 gap-3 rounded-xl px-1 py-2">
                    <CalendarCheck size={16} />
                    <span className="flex-1 text-sm">My bookings</span>
                    <ChevronRight size={18} />
                </Link>
                <Link to="/wishlist" className="flex items-center hover:bg-black/5 transition-all duration-300 gap-3 rounded-xl px-1 py-2">
                    <Heart size={16} />
                    <span className="flex-1 text-sm">Wishlist</span>
                    <ChevronRight size={18} />
                </Link>
            </div>

            <div className="mt-8 flex items-center justify-end">
                <button onClick={() => { handleLogout() }} className="py-2 gap-2 text-sm px-5  border-1 hover:shadow-[0_8px_8px_rgba(0,0,0,0.1)]  rounded-full flex items-center justify-center transition-all duration-300 ">
                    Log Out
                    <SquareArrowRightExit size={16} />
                </button>
            </div>
        </div>
    )
}

export default UserAccount
