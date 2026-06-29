import { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router'
import { useState } from 'react'
import { useProduct } from '../../hooks/useProduct'
import { useProductForm } from '../../hooks/useProductForm'
import './ProductForm.css'

export default function ProductEdit() {
    const { pid } = useParams<{ pid: string }>()
    const navigate = useNavigate()

    const { products, updateProduct } = useProduct(pid, '')
    const product = products[0] ?? null
    const { form, setForm, handleChange } = useProductForm({ title: '', price: '', category: '', stock: '' })

    const [_, setError] = useState('') // yes i am ignoring the error return value
    const [submitting, setSubmitting] = useState(false)

    useEffect(() => {
        // wait until product actually exists and load its values (or it crashes)
        if (!product) return
        setForm({
            title: product.title,
            price: String(product.price),
            category: product.category,
            stock: String(product.stock),
        })
    }, [product])

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault() // if this line doesn't exist, we just loop forever
        setSubmitting(true)
        setError('')

        const ok = await updateProduct(pid!, form)

        if (ok) {
            navigate(`/product/${pid}`)
        } else {
            setError('Something went wrong. Please try again.')
            setSubmitting(false)
        }
    }

    return (
        <div id="product-form-container">
            <h1>Edit Product #{pid}</h1>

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
                    <button type="button" onClick={() => navigate(`/product/${pid}`)}>Cancel</button>
                    <button type="submit" disabled={submitting}>
                        {submitting ? 'Saving...' : 'Save'}
                    </button>
                </div>
            </form>
        </div>
    )
}
