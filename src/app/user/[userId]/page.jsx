import React from 'react';

const UserDetailsPage =async ({params}) => {
    const {userId} = await params
    const res = await fetch(`http://localhost:8000/users/${userId}`)
    const user = await res.json()
    return (
        <div>
            <h1>
                Here is user details
            </h1>
            <p>
                {user._id}
            </p>
            <h2>
                Name: {user.name}
            </h2>
            <p>
                Email: {user.email}
            </p>
        </div>
    );
};

export default UserDetailsPage;