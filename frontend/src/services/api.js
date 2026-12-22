
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

async function authenticatedFetch(url, options = {}) {
    const response = await fetch(url, options)

    if (response.status === 401) {
        localStorage.removeItem('token')
        localStorage.removeItem('admin')

        if (window.location.pathname !== '/admin/login') {
            window.location.href = '/admin/login'
        }
    }

    return response
}

export async function getProducts() {
    const response = await fetch(`${API_URL}/api/products`)

    if (!response.ok) {
        throw new Error('Erro ao buscar produtos')
    }

    return await response.json()
}

export async function getCategories() {
    const response = await fetch(`${API_URL}/api/categories`)

    if (!response.ok) {
        throw new Error('Erro ao buscar categorias')
    }

    return await response.json()
}

export async function loginAdmin(email, password) {
    const response = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            email,
            password
        })
    })

    const data = await response.json()

    if (!response.ok) {
        throw new Error(data.error || 'Erro ao realizar login')
    }

    return data
}

export async function createProduct(product) {
    const token = localStorage.getItem('token')

    const response = await authenticatedFetch(`${API_URL}/api/products`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(product)
    })

    const data = await response.json()

    if (!response.ok) {
        throw new Error(data.error || 'Erro ao cadastrar produto')
    }

    return data
}

export async function uploadProductImage(productId, image) {
    const token = localStorage.getItem('token')

    const formData = new FormData()
    formData.append('image', image)

    const response = await authenticatedFetch(
        `${API_URL}/api/products/upload/${productId}`,
        {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body: formData
        }
    )

    const data = await response.json()

    if (!response.ok) {
        throw new Error(data.error || 'Erro ao enviar imagem')
    }

    return data
}

export async function updateProduct(id, product) {
    const token = localStorage.getItem('token')

    const response = await authenticatedFetch(`${API_URL}/api/products/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(product)
    })

    const data = await response.json()

    if (!response.ok) {
        throw new Error(data.error || 'Erro ao atualizar produto')
    }

    return data
}

export async function deleteProduct(id) {
    const token = localStorage.getItem('token')

    const response = await authenticatedFetch(`${API_URL}/api/products/${id}`, {
        method: 'DELETE',
        headers: {
            'Authorization': `Bearer ${token}`
        }
    })

    const data = await response.json()

    if (!response.ok) {
        throw new Error(data.error || 'Erro ao excluir produto')
    }

    return data
}

export async function updateProductAvailability(id, available) {
    const token = localStorage.getItem('token')

    const response = await authenticatedFetch(
        `${API_URL}/api/products/${id}/availability`,
        {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ available })
        }
    )

    const data = await response.json()

    if (!response.ok) {
        throw new Error(data.error || 'Erro ao atualizar disponibilidade')
    }

    return data
}
export async function createCategory(name) {
    const token = localStorage.getItem('token')

    const response = await authenticatedFetch(`${API_URL}/api/categories`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ name })
    })

    const data = await response.json()

    if (!response.ok) {
        throw new Error(data.error || 'Erro ao cadastrar categoria')
    }

    return data
}
export async function updateCategory(id, name) {
    const token = localStorage.getItem('token')

    const response = await authenticatedFetch(`${API_URL}/api/categories/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ name })
    })

    const data = await response.json()

    if (!response.ok) {
        throw new Error(data.error || 'Erro ao atualizar categoria')
    }

    return data
}
export async function deleteCategory(id) {
    const token = localStorage.getItem('token')

    const response = await authenticatedFetch(`${API_URL}/api/categories/${id}`, {
        method: 'DELETE',
        headers: {
            'Authorization': `Bearer ${token}`
        }
    })

    const data = await response.json()

    if (!response.ok) {
        throw new Error(data.error || 'Erro ao excluir categoria')
    }

    return data
}
export async function getRestaurant() {
    const response = await fetch(`${API_URL}/api/restaurant`)
    const data = await response.json()

    if (!response.ok) {
        throw new Error(data.error || 'Erro ao buscar restaurante.')
    }

    return data
}

export async function updateRestaurant(restaurant) {
    const token = localStorage.getItem('token')

    const response = await authenticatedFetch(
        `${API_URL}/api/restaurant`,
        {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify(restaurant)
        }
    )

    const data = await response.json()

    if (!response.ok) {
        throw new Error(data.error || 'Erro ao atualizar restaurante.')
    }

    return data
}
export async function uploadRestaurantLogo(image) {
    const token = localStorage.getItem('token')

    const formData = new FormData()
    formData.append('image', image)

    const response = await authenticatedFetch(
        `${API_URL}/api/restaurant/upload-logo`,
        {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${token}`
            },
            body: formData
        }
    )

    const data = await response.json()

    if (!response.ok) {
        throw new Error(data.error || 'Erro ao enviar logo.')
    }

    return data
}