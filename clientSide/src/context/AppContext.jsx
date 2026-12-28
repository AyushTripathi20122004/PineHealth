import axios from 'axios'
import { createContext, useState, useEffect } from 'react'

export const AppContext = createContext(null)

const AppContextProvider = ({ children }) => {

    // user infromation 
    const [userDetails, setUserDetails] = useState(null)

    const fetchUserDetails = async () => {
        try {
            const response = await axios.get(
                `${import.meta.env.VITE_SERVER_URL}/api/auth/user/details`, { withCredentials: true }
            )
            setUserDetails(response?.data?.data)

            return response?.data?.data
        } catch (error) {
            console.error('Failed to fetch user details:', error)
            setUserDetails(null)
            return null
        }
    }

    // fetch cottages
    const [cottages, setCottages] = useState(null)
    useEffect(() => {
        fetchUserDetails()
        const fetchCottages = async () => {
            try {
                const response = await axios.get(`${import.meta.env.VITE_SERVER_URL}/api/admin/Cottages`, { withCredentials: true })
                setCottages(response?.data?.cottages);
            } catch (error) {
                console.error('Failed to fetch cottages:', error)
            }
        }
        fetchCottages()

    }, [])



    return (
        <AppContext.Provider value={{ cottages, userDetails, setUserDetails, fetchUserDetails }}>
            {children}
        </AppContext.Provider>
    )
}

export default AppContextProvider
