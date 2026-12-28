import { stays } from '../../data/siteData'
import StayCard from '../../components/common/StayCard'
import { MoreVertical } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import UpdateCottagesForm from './UpdateCottagesForm'
import { useState } from 'react'
import axios from 'axios'
export default function AdminCottages({ cottages}) {
  const location = useLocation().pathname

  const [UpdateCottage, setUpdateCottage] = useState(false)
  const [CottageData, setCottageData] = useState([])
  const [openMenuId, setOpenMenuId] = useState(null)

  const [deletingCottageId, setDeletingCottageId] = useState(null)
  const [deletedCottageIds, setDeletedCottageIds] = useState([])
  const [deleteMessage, setDeleteMessage] = useState('')

  const handleDeleteCottage = async (id) => {
    setDeletingCottageId(id)
    setDeleteMessage('')
    try {
      await axios.delete(`${import.meta.env.VITE_SERVER_URL}/api/admin/deleteCottage/${id}`,{withCredentials:true})
      setDeletedCottageIds((ids) => [...ids, id])
      setDeleteMessage('Cottage deleted successfully.')
      setOpenMenuId(null)
    } catch (error) {
      console.error('Failed to delete cottage:', error)
      setDeleteMessage('Cottage deletion failed.')
    } finally {
      setDeletingCottageId(null)
    }
  }
  return (
    <div >
      <section className="listing section-pad">
        <div className="listing-meta">
          <span>{cottages?.length > 9 ? cottages?.length : `0${cottages?.length}`} DISTINCTIVE STAYS</span>
          <span>ALL RATES INCLUDE BREAKFAST</span>
        </div>

        {deleteMessage && <p role="status" className="mb-4">{deleteMessage}</p>}

        <div className={`${UpdateCottage == true ? 'hidden' : 'block'}`}>
          <div className={`stay-grid stay-grid-all `}>

            {cottages?.filter((stay) => !deletedCottageIds.includes(stay._id)).map((stay, i) => (
              <div key={stay._id} style={{ position: 'relative' }}>
                <StayCard stay={stay} index={i} />

                {deletingCottageId === stay._id && (
                  <div className="absolute inset-0 z-10 flex items-center justify-center rounded-lg bg-black/50 text-white" role="status" aria-label="Deleting cottage">
                    <span className="h-8 w-8 animate-spin rounded-full border-4 border-white/40 border-t-white" />
                  </div>
                )}

                {/* make their component */}
                <div className={location === '/admin' ? 'block' : 'hidden'} style={{ position: 'absolute', top: 12, right: 12, zIndex: 1 }}>

                  <button
                    onClick={() => setOpenMenuId(openMenuId === stay._id ? null : stay._id)}
                    type="button"
                    aria-label={`Options for ${stay.name}`}
                    aria-expanded={openMenuId === stay._id}
                    title="Cottage options"
                    className="rounded-full hover:scale-95 bg-green-950 p-2"
                  >
                    <MoreVertical size={16} className="text-white" />
                  </button>

                  {openMenuId === stay._id && (
                    <div className="absolute right-0 mt-2 flex min-w-24 flex-col overflow-hidden text-white rounded-md bg-green-900 shadow-lg">
                      <button
                        onClick={() => {
                          setUpdateCottage(true)
                          setCottageData(stay)
                          setOpenMenuId(null)
                        }}
                        type="button"
                        className="px-4 py-2 text-left hover:bg-green-950 "
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => {handleDeleteCottage(stay._id);setOpenMenuId(null)}}
                        type="button"
                        className="px-4 py-2 text-left hover:bg-green-950 "
                      >
                        Delete
                      </button>
                    </div>

                  )}

                </div>

              </div>
            ))}
          </div>
        </div>

        {/* cottage update form here */}
        <UpdateCottagesForm UpdateCottage={UpdateCottage} setUpdateCottage={setUpdateCottage} CottageData={CottageData} />
      </section>
    </div>
  )
}
