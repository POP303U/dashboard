import { useState, useEffect } from 'react'
import './UsersPanel.css'

interface User {
    firstName: string;
    lastName: string;
    age: string;
    id: string;
    address: { 
        city: string; 
        country: string 
    };
}

export default function UsersPanel() {
    /* how many items per page we show before loading more manually */
    const elementCount = 30 

    const [clickedUser, setClickedUser] = useState<User|null>(null);
    const [users, setUsers] = useState<User[]>([]);

    const fetchUsers = async (skip = 0) => {
        /* api defines skip as a selector that takes data n indexes into the object */
        const res = await fetch(`https://dummyjson.com/users?limit=${elementCount}&skip=${skip}`).then(r => r.json())

        /* skip === 0, makes sure we don't load previous data we don't even have */
        setUsers(prev => skip === 0 ? res.users : [...prev, ...res.users])
    }

    /* i can't have fetchUsers in here since it needs to be in the global scope */
    useEffect(() => {
        fetchUsers()
    }, [])

    return (
        <div>
            <h1>Users</h1>
            {clickedUser && <p>{clickedUser.firstName}</p>}
            <div id="user-list-container">
                <ul>
                    <li id="user-list-header">
                        <span>Name</span>
                        <span>Age</span>
                        <span>Location</span>
                    </li>
                    {users.map(user =>
                        <li onClick={() => setClickedUser(user)} id="user-list" key={user.id}>
                            <span id="user-list-name">{user.firstName} {user.lastName}</span>
                            <span id="user-list-age">{user.age}</span>
                            <span id="user-list-residency">{user.address.country} - {user.address.city}</span>
                        </li>
                    )}
                </ul>
                <button id="load-more-btn" onClick={() => fetchUsers(users.length)}>Load more</button>
            </div>
        </div>
    )
}