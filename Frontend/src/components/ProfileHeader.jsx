import React, { useRef, useState, useEffect } from 'react'
import { useAuthStore } from '../store/useAuthStore'
import { useChatStore } from '../store/useChatStore'
import dp from '../assets/dp.png'
import { LogOutIcon, Volume2Icon, VolumeOffIcon } from 'lucide-react'
import mouseClickSoundFile from '../assets/mouse-click.mp3'

const mouseClickSound = new Audio(mouseClickSoundFile)

const ProfileHeader = () => {
    const { logout, authUser, updateProfile, isUpdatingProfile } = useAuthStore()
    const { isSoundEnable, toggleSound } = useChatStore()

    const [selectedImg, setSelectedImg] = useState(null)
    const [localName, setLocalName] = useState(authUser?.fullName || "")

    const fileInputRef = useRef(null)

    // Keep localName synced with authUser
    useEffect(() => {
        if (authUser?.fullName) setLocalName(authUser.fullName)
    }, [authUser?.fullName])

    const handleImageUpload = (e) => {
        const file = e.target.files[0]
        if (!file) return

        const reader = new FileReader()
        reader.readAsDataURL(file)

        reader.onloadend = async () => {
            const base64Image = reader.result
            setSelectedImg(base64Image)

            // Optimistic update to authUser
            await updateProfile({ profilePic: base64Image })
            e.target.value = ""
        }
    }

    const handleSoundClick = () => {
        mouseClickSound.currentTime = 0
        mouseClickSound.play().catch((err) => console.log('audio play failed', err))
        toggleSound()
    }

    return (
        <div className='p-6 border-b border-zinc-700 bg-zinc-900'>
            <div className='flex items-center justify-between'>
                {/* Left section: Avatar + Name */}
                <div className='flex items-center gap-3'>
                    {/* Avatar */}
                    <div className='avatar online relative'>
                        <button
                            className='w-11 h-11 rounded-full overflow-hidden relative group'
                            onClick={() => fileInputRef.current.click()}
                            disabled={isUpdatingProfile}
                        >
                            <img
                                src={selectedImg || authUser?.profilePic || dp}
                                alt="User Image"
                                className={`w-full h-full object-cover cursor-pointer ${isUpdatingProfile ? 'opacity-60' : ''}`}
                            
                            />

                            {/* Hover overlay */}
                            {!isUpdatingProfile && (
                                <div className='absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity'>
                                    <span className='text-white text-xs'>Change</span>
                                </div>
                            )}

                            {/* Loading spinner */}
                            {isUpdatingProfile && (
                                <div className='absolute inset-0 flex items-center justify-center bg-black/50'>
                                    <div className='w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin'></div>
                                </div>
                            )}
                        </button>

                        {/* Hidden file input */}
                        <input
                            type="file"
                            accept='image/*'
                            ref={fileInputRef}
                            onChange={handleImageUpload}
                            hidden
                        />
                    </div>

                    {/* Username + Status */}
                    <div>
                        <h2 className='text-slate-300 font-medium text-base max-w-[180px] truncate'>
                            {localName}
                        </h2>
                        <p className='text-slate-400 text-sm'>Online</p>
                    </div>
                </div>

                {/* Right section: Buttons */}
                <div className='flex gap-4 items-center'>
                    {/* Logout */}
                    <button
                        onClick={logout}
                        className='text-slate-400 hover:text-slate-200 transition-colors'
                    >
                        <LogOutIcon className="w-5 h-5" />
                    </button>

                    {/* Sound Toggle */}
                    <button
                        className="text-slate-400 hover:text-slate-200 transition-colors"
                        onClick={handleSoundClick}
                    >
                        {isSoundEnable ? (
                            <VolumeOffIcon className="w-4 h-4" />
                        ) : (
                            <Volume2Icon className="w-4 h-4" />
                        )}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default ProfileHeader
