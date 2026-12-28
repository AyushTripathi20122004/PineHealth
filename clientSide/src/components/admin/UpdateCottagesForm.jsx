import React, { useRef, useState, useEffect } from 'react'
import { ImagePlus, LoaderCircle, Plus, VideoIcon, ArrowLeft } from 'lucide-react'
import axios from 'axios'
const UpdateCottagesForm = ({ UpdateCottage, setUpdateCottage, CottageData }) => {
    

    const [Images, setImages] = useState(CottageData?.images || []);

    useEffect(() => {
        setImages(CottageData?.images || []);
    }, [CottageData]);

    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submissionMessage, setSubmissionMessage] = useState('')
    const requestController = useRef(null)

    const handleUpdateCottage = async (event) => {
        event.preventDefault()
        if (isSubmitting) return

        const formData = new FormData(event.currentTarget)
        const controller = new AbortController()
        requestController.current = controller
        setIsSubmitting(true)
        setSubmissionMessage('')

        try {
            await axios.post(`${import.meta.env.VITE_SERVER_URL}/api/admin/updateCottage/${CottageData._id}`, formData, {
                signal: controller.signal,
                withCredentials: true,
            })
            setSubmissionMessage('Cottage updated successfully.')
        } catch (error) {
            if (axios.isCancel(error) || error.name === 'CanceledError') {
                setSubmissionMessage('Update cancelled.')
            } else {
                setSubmissionMessage(error.response?.data?.message || 'Unable to update cottage. Please try again.')
            }
        } finally {
            if (requestController.current === controller) {
                requestController.current = null
                setIsSubmitting(false)
            }
        }
    }
    return (
        <div className={` ${UpdateCottage == true ? 'block' : 'hidden'} `}>
            <div className="admin-intro-row">
                <div>
                    <small>PROPERTY AT A GLANCE</small>
                    <p>A quiet overview of how your stay business is doing.</p>
                </div>

                <button
                    onClick={() => {
                        setUpdateCottage(false)
                    }}
                    className="admin-primary">
                    {UpdateCottage == true ? <> <ArrowLeft size={16} /> back </> : <> <Plus size={16} /> Add cottage </>}

                </button>
            </div>
            <form onSubmit={handleUpdateCottage} className={`admin-form ${UpdateCottage == true ? 'block' : 'hidden'} `}>

                <section className="admin-panel">

                    <small>01 · THE ESSENTIALS</small>
                    <h2>Tell us about the cottage</h2>

                    <label>
                        Cottage name
                        <input
                            name='name'
                            defaultValue={CottageData?.name}
                            type="text"
                            placeholder="e.g. The Orchard Retreat"
                        />
                    </label>

                    <label>
                        Description
                        <textarea
                            name='discription'
                            rows="4"
                            defaultValue={CottageData?.discription}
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
                                defaultValue={CottageData?.maxOccupancy}
                                name='maxOccupancy'
                            />
                        </label>

                        <label>
                            Price per night (INR)
                            <input type="number"
                                name='pricePerNight'
                                defaultValue={CottageData?.pricePerNight}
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
                            defaultValue={CottageData?.images}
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
                        onClick={() => requestController.current?.abort()}
                        disabled={!isSubmitting}
                    >
                        {isSubmitting ? 'Cancel update' : 'Discard'}
                    </button>

                    <button type="submit" className="admin-primary" disabled={isSubmitting}>
                        {isSubmitting ? <LoaderCircle size={16} className="animate-spin" /> : <Plus size={16} />}
                        {isSubmitting ? 'Saving...' : 'Save cottage'}
                    </button>

                </div>
                <div className='flex items-center justify-end'>
                    <span role="status" aria-live="polite" className='text-sm font-serif'>{submissionMessage}</span>
                </div>

            </form>
        </div>
    )
}

export default UpdateCottagesForm
