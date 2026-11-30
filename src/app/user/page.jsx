import UserCard from '@/components/UserCard';
import React, { use } from 'react';

const UserPage = async () => {
    const res = await fetch('http://localhost:8000/users')
    const users = await res.json()
    return (
        <div>
            <h1>
                Here is all users {users.length}
            </h1>
            <div className='grid grid-cols-3 gap-4'>
                {
                    users.map(user => <UserCard key={user._id} user={user}></UserCard>)
                }
            </div>
        </div>
    );
};

export default UserPage;