import React, { useRef, useState } from 'react'
import axios from 'axios'

import { ImagePlus, LoaderCircle, Plus, VideoIcon, } from 'lucide-react'


const AddCotagesForm = ({ setAddCottage, addCottage }) => {

    const [Images, setImages] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submissionMessage, setSubmissionMessage] = useState('')
    const requestController = useRef(null)

    // http:3000/api/admin/addCottage

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (isSubmitting || requestController.current) return

        const form = e.currentTarget
        const formData = new FormData(form)
        const controller = new AbortController()
        requestController.current = controller
        setSubmissionMessage('')

        try {
            setIsSubmitting(true)
            await axios.post(`${import.meta.env.VITE_SERVER_URL}/api/admin/addCottage`, formData, {
                signal: controller.signal,
                withCredentials: true,
            });
            setSubmissionMessage('Cottage saved successfully.')
            form.reset()
            Images?.forEach((image) => URL.revokeObjectURL(image))
            setImages(null)
        } catch (error) {
            if (!axios.isCancel(error) && error.code !== 'ERR_CANCELED') {
                console.error('Failed to add cottage:', error)
                setSubmissionMessage('Failed to save cottage. Please try again.')
            }
        } finally {
            if (requestController.current === controller) {
                requestController.current = null
            }
            setIsSubmitting(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className={`admin-form ${addCottage == true ? 'block' : 'hidden'} `}>

            <section className="admin-panel">

                <small>01 · THE ESSENTIALS</small>
                <h2>Tell us about the cottage</h2>

                <label>
                    Cottage name
                    <input
                        name='name'
                        type="text"
                        placeholder="e.g. The Orchard Retreat"
                    />
                </label>

                <label>
                    Description
                    <textarea
                        name='discription'
                        rows="4"
                        placeholder="Describe the cottage, its atmosphere and what makes it special..."
                    />
                </label>

            </section>

            <section className="admin-panel">

                <small>02 · SPACE & COMFORT</small>
                <h2>What does it include?</h2>

                <div className="admin-form-two">

                    <label>
                        Number of rooms
                        <input
                            type="number"
                            placeholder="3"
                            name='maxOccupancy'
                        />
                    </label>

                    <label>
                        Price per night (INR)
                        <input type="number"
                            name='pricePerNight'
                            placeholder="7800" />
                    </label>

                </div>

            </section>

            <section className="admin-panel">

                <small>03 · VISUAL STORY</small>
                <h2>Photos & video</h2>

                <label>
                    <span>
                        <ImagePlus size={15} /> Upload cottage images
                    </span>

                    <input
                        name='images'
                        type="file" accept="image/*" multiple
                        onChange={(e) => {
                            const files = Array.from(e.target.files)
                            setImages(files.map((file) => URL.createObjectURL(file)))
                        }}

                    />
                    <small>Choose multiple cottage images.</small>

                    <div className={`flex flex-wrap gap-2 ${Images ? 'flex' : 'hidden'} `}>
                        {
                            Images?.map((elem, idx) => {
                                return (
                                    <div key={idx} className='max-w-50 h-auto w-full'>
                                        <img src={elem} className='h-full w-full object-cover object-center' alt="" srcset="" />
                                    </div>
                                )
                            })
                        }
                    </div>
                </label>


            </section>

            <div className="admin-form-actions">

                <button
                    type="button" className="admin-back"
                    onClick={() => {
                        requestController.current?.abort()
                        requestController.current = null
                    }}
                >
                    Discard
                </button>

                <button type="submit" className="admin-primary" disabled={isSubmitting} aria-busy={isSubmitting}>
                    {isSubmitting ? <LoaderCircle size={16} className="animate-spin" /> : <Plus size={16} />}
                    {isSubmitting ? 'Saving cottage...' : 'Save cottage'}
                </button>

            </div>
            <div className='flex items-center justify-end'>
                <span role="status" aria-live="polite" className=' text-sm font-serif'>{submissionMessage}</span>
            </div>

        </form>
    )
}

export default AddCotagesForm
