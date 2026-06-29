import { useState, useEffect } from 'react'
import { useParams, useSearchParams, useNavigate } from 'react-router'
import { useProduct } from '../../hooks/useProduct'
import './ProductPanel.css'

export default function ProductPanel() {
    const { pid } = useParams<{ pid?: string }>()

    const [searchParams, setSearchParams] = useSearchParams()
    const navigate = useNavigate()

    const nameFromUrl = searchParams.get('name') ?? ''

    const [nameInput, setNameInput] = useState(nameFromUrl)
    const [pidInput, setPidInput] = useState(pid ?? '')
 
    const { products, error, loadMore } = useProduct(pid, nameFromUrl)

    // Keep the text boxes in sync when the user navigates back/forward
    useEffect(() => { 
        setNameInput(nameFromUrl) 
        setPidInput(pid ?? '')
    }, [pid, nameFromUrl])

    // Press Enter in the name box to search
    function handleNameCommit() {
        if (pid) navigate('/product')
        setSearchParams(nameInput ? { name: nameInput } : {})
    }

    // Typing in the ID box navigates to /product/:id immediately
    function handlePidChange(value: string) {
        setPidInput(value)
        setNameInput('')
        navigate(value ? `/product/${value}` : '/product')
    }

    return (
        <div>
            <h1>Products</h1>

            {error && <p>{error}</p>}

            <div id="product-search-bar">
                <input
                    id="product-search-name"
                    type="text"
                    placeholder="Search by name..."
                    value={nameInput}
                    onChange={e => setNameInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleNameCommit()}
                />
                <input
                    id="product-search-pid"
                    type="number"
                    placeholder="Product ID"
                    value={pidInput}
                    onChange={e => handlePidChange(e.target.value)}
                    min={1}
                />
            </div>

            <div id="product-list-container">
                <ul>
                    <li id="product-list-header">
                        <span>Title</span>
                        <span>Price</span>
                        <span>Category</span>
                        <span>Stock</span>
                        <span></span>
                    </li>
                    {products.map(product => (
                        <li id="product-list" key={product.id}>
                            <span id="product-list-title">{product.title}</span>
                            <span id="product-list-price">${product.price}</span>
                            <span id="product-list-category">{product.category}</span>
                            <span id="product-list-stock">{product.stock}</span>
                            <span id="product-list-actions">
                                <button onClick={() => navigate(`/product/${product.id}/edit`)}>Edit</button>
                                <button onClick={() => navigate(`/product/${product.id}/delete`)}>Delete</button>
                            </span>
                        </li>
                    ))}
                </ul>
                {!pid && (
                    <button id="load-more-btn" onClick={loadMore}>Load more</button>
                )}
            </div>
        </div>
    )
}

// .filter(product => product.price > parseInt(priceFromUrl, 10)