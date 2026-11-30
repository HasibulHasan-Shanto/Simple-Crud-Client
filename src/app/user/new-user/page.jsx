'use client'
import React from 'react';
import { Button } from "@/components/ui/button"
import {
    Field,
    FieldDescription,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { redirect } from 'next/navigation';

const NewUserPage = () => {
    const handleNewUser =async (e) => {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)
        const userData = Object.fromEntries(formData.entries())
        console.log('after add new user', userData);
        const res = await fetch('http://localhost:8000/users', {
            method: 'POST',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(userData)
        })
        console.log('post db', res);
        if(res.ok){
            redirect('/user')
        }

    }
    return (
        <div>
            <form onSubmit={handleNewUser}>
                <FieldGroup>
                    <Field>
                        <FieldLabel htmlFor="fieldgroup-name">Name</FieldLabel>
                        <Input id="fieldgroup-name" name='name' placeholder="Jordan Lee" />
                    </Field>
                    <Field>
                        <FieldLabel htmlFor="fieldgroup-email">Email</FieldLabel>
                        <Input
                        name='email'
                            id="fieldgroup-email"
                            type="email"
                            placeholder="name@example.com"
                        />
                        <FieldDescription>
                            We&apos;ll send updates to this address.
                        </FieldDescription>
                    </Field>
                    <Field orientation="horizontal">
                        <Button type="reset" variant="outline">
                            Reset
                        </Button>
                        <Button type="submit">Add User</Button>
                    </Field>
                </FieldGroup>
            </form>
        </div>
    );
};

export default NewUserPage;