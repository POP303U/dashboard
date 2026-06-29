import { useState, useEffect } from 'react'

interface Product {
    id: number
    title: string
    price: number
    category: string
    stock: number
}

interface ProductFields {
    title: string
    price: string
    category: string
    stock: string
}

const PAGE_SIZE = 30
const API = 'https://dummyjson.com/products'

export function useProduct(pid: string | undefined, name: string) {
    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        async function load() {
            setLoading(true)
            setError(null)
            try {
                const url =
                    pid
                        ? `${API}/${pid}` :
                    name
                        ? `${API}/search?q=${encodeURIComponent(name)}&limit=${PAGE_SIZE}&skip=0` :
                          `${API}?limit=${PAGE_SIZE}&skip=0`

                const data = await fetch(url).then(r => r.json())
                setProducts(pid ? (data.id ? [data] : []) : (data.products ?? []))
            } catch {
                setError('Failed to load products.')
            }

            setLoading(false)
        }
        load()
    }, [pid, name])

    async function loadMore() {
        try {
            const url =
                name
                    ? `${API}/search?q=${encodeURIComponent(name)}&limit=${PAGE_SIZE}&skip=${products.length}` :
                      `${API}?limit=${PAGE_SIZE}&skip=${products.length}`
            const data = await fetch(url).then(r => r.json())
            setProducts(prev => [...prev, ...(data.products ?? [])])
        } catch {
            setError('Failed to load more products.')
        }
    }

    async function createProduct(fields: ProductFields): Promise<boolean> {
        const res = await fetch(`${API}/add`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                title: fields.title,
                price: Number(fields.price),
                category: fields.category,
                stock: Number(fields.stock),
            }),
        })
        const data = await res.json()
        return !!data.id
    }

    async function updateProduct(id: string, fields: ProductFields): Promise<boolean> {
        const res = await fetch(`${API}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                title: fields.title,
                price: Number(fields.price),
                category: fields.category,
                stock: Number(fields.stock),
            }),
        })
        const data = await res.json()
        return !!data.id
    }

    async function deleteProduct(id: string): Promise<boolean> {
        const res = await fetch(`${API}/${id}`, { method: 'DELETE' })
        const data = await res.json()
        return !!(data.isDeleted || data.id)
    }

    return { products, loading, error, loadMore, createProduct, updateProduct, deleteProduct }
}
