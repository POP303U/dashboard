import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useProduct } from '../../hooks/useProduct'
import { useProductForm } from '../../hooks/useProductForm'
import './ProductForm.css'

export default function ProductCreate() {
    const navigate = useNavigate()

    const { createProduct } = useProduct(undefined, '')
    const { form, handleChange } = useProductForm({ title: '', price: '', category: '', stock: '' })
    const [_, setError] = useState('') // yes im ignoring the error for now
    const [submitting, setSubmitting] = useState(false)

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault() // prevents the browser refreshing
        setSubmitting(true)
        setError('')

        const ok = await createProduct(form)

        if (ok) {
            navigate('/product')
        } else {
            setError('Something went wrong. Please try again.')
            setSubmitting(false)
        }
    }

    return (
        <div id="product-form-container">
            <h1>Create Product</h1>

            <form id="product-form" onSubmit={handleSubmit}>
                <label>
                    Title
                    <input name="title" value={form.title} onChange={handleChange} required />
                </label>
                <label>
                    Price
                    <input name="price" type="number" min="0" step="0.01" value={form.price} onChange={handleChange} required />
                </label>
                <label>
                    Category
                    <input name="category" value={form.category} onChange={handleChange} required />
                </label>
                <label>
                    Stock
                    <input name="stock" type="number" min="0" value={form.stock} onChange={handleChange} required />
                </label>

                <div id="product-form-actions">
                    <button type="button" onClick={() => navigate('/product')}>Cancel</button>
                    <button type="submit" disabled={submitting}>
                        {submitting ? 'Creating...' : 'Create'}
                    </button>
                </div>
            </form>
        </div>
    )
}
