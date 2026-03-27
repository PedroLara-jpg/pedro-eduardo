import {useState} from 'react'
import { UserContext } from '../contexts/UserContext'
import DataUser from '../components/DataUser'

export default function UserProvider({ children }) {

    const [user, setUser] = useState({ name: '' });

    return (
        <UserContext.Provider value={{user, setUser}}>
            {children}
            <DataUser />
        </UserContext.Provider>
    )
}