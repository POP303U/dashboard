import { useState } from 'react'

// This custom hook is really confusing and i don't know how it works
export function useProductForm(initial: { title: string; price: string; category: string; stock: string }) {
    const [form, setForm] = useState(initial)

    // so it reacts on browser input fields
    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    return { form, setForm, handleChange }
}
