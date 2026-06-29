import { useState } from 'react'
import { useParams, useNavigate } from 'react-router'
import { useProduct } from '../../hooks/useProduct'
import './ProductForm.css'

export default function ProductDelete() {
    const { pid } = useParams<{ pid: string }>()
    const navigate = useNavigate()

    const { products, deleteProduct } = useProduct(pid, '')
    const product = products[0] ?? null
    const [error, setError] = useState('')
    const [submitting, setSubmitting] = useState(false)

    async function handleDelete() {
        setSubmitting(true)
        setError('')

        const ok = await deleteProduct(pid!)

        if (ok) {
            navigate('/product')
        } else {
            setError('Something went wrong. Please try again.')
            setSubmitting(false)
        }
    }

    return (
        <div id="product-form-container">
            <h1>Delete Product</h1>

            <p id="product-delete-confirm">
                Are you sure you want to delete <strong>{product?.title}</strong> (#{pid})?
            </p>

            {error && <p id="product-form-error">{error}</p>}

            <div id="product-form-actions">
                <button onClick={() => navigate(`/product/${pid}`)}>Cancel</button>
                <button id="product-delete-btn" onClick={handleDelete} disabled={submitting}>
                    {submitting ? 'Deleting...' : 'Delete'}
                </button>
            </div>
        </div>
    )
}
