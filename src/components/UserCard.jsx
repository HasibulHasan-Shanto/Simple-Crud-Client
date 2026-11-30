'use client'
import React from 'react';
import { Button } from "@/components/ui/button"
import {
    Card,
    CardAction,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import UpdateUser from './UpdateUser';
const UserCard = ({ user }) => {
    const router = useRouter()
    const handleDelete = async (_id)=>{
        console.log('delete done', _id);
        const res = await fetch(`http://localhost:8000/users/${_id}`, {
            method: 'DELETE'
        })
        const afterDelete = await res.json()
        console.log('After delete data', afterDelete);
        if (afterDelete.deletedCount > 0 ){
            router.refresh()
        }
    }
    return (
        <Card className="relative mx-auto w-full max-w-sm pt-0">
            <CardHeader>
                <CardAction>
                    No Action
                </CardAction>
                <CardTitle>{user.name}</CardTitle>
                <CardDescription>
                    {user.email}
                </CardDescription>
            </CardHeader>
            <CardFooter>
                <Link href={`/user/${user._id}`}>
                    <Button className="w-full">View Details</Button>
                </Link>
                <Button onClick={() => handleDelete(user._id)} 
                className="destructive">Delete</Button>
                <UpdateUser user={user}></UpdateUser>
            </CardFooter>
        </Card>
    );
};

export default UserCard;