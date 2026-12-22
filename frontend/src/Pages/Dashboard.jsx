
import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import './Dashboard.css'

import {
    getProducts,
    getCategories,
    createProduct,
    uploadProductImage,
    updateProduct,
    deleteProduct,
    updateProductAvailability,
    createCategory,
    updateCategory,
    deleteCategory,
    getRestaurant,
    updateRestaurant,
    uploadRestaurantLogo
} from '../services/api'

function Dashboard() {
    const navigate = useNavigate()

    // Estados do restaurante
    const [restaurant, setRestaurant] = useState(null)
    const [restaurantName, setRestaurantName] = useState('')
    const [restaurantDescription, setRestaurantDescription] = useState('')
    const [showRestaurantSettings, setShowRestaurantSettings] = useState(false)

    const [restaurantLogo, setRestaurantLogo] = useState(null)
const [logoPreview, setLogoPreview] = useState('')

    // Estados dos cards de gerenciamento
    const [showCategories, setShowCategories] = useState(false)

    // Estados dos produtos e categorias
    const [products, setProducts] = useState([])
    const [categories, setCategories] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    // Estados do gerenciamento de categorias
    const [categoryName, setCategoryName] = useState('')
    const [editingCategoryId, setEditingCategoryId] = useState(null)
    const [editingCategoryName, setEditingCategoryName] = useState('')

    // Estados do cadastro de produtos
    const [name, setName] = useState('')
    const [description, setDescription] = useState('')
    const [price, setPrice] = useState('')
    const [categoryId, setCategoryId] = useState('')
    const [image, setImage] = useState(null)

    // Estados da edição de produtos
    const [editingProductId, setEditingProductId] = useState(null)
    const [showEditModal, setShowEditModal] = useState(false)
    const [editName, setEditName] = useState('')
    const [editDescription, setEditDescription] = useState('')
    const [editPrice, setEditPrice] = useState('')
    const [editCategoryId, setEditCategoryId] = useState('')
    const [editImage, setEditImage] = useState(null)

    // Ordenar produtos: disponíveis primeiro
    function sortProducts(products) {
        return [...products].sort((a, b) => {
            const aAvailable = a.available === true || a.available === 1
            const bAvailable = b.available === true || b.available === 1

            return Number(bAvailable) - Number(aAvailable)
        })
    }

    // Abrir/fechar configurações do restaurante
    function toggleRestaurantSettings() {
        setShowRestaurantSettings(current => !current)
        setShowCategories(false)
    }

    // Abrir/fechar gerenciamento de categorias
    function toggleCategories() {
        setShowCategories(current => !current)
        setShowRestaurantSettings(false)
    }

    // Carregar produtos
    useEffect(() => {
        async function loadProducts() {
            try {
                const data = await getProducts()
                setProducts(sortProducts(data))
            } catch (error) {
                setError(error.message)
            } finally {
                setLoading(false)
            }
        }

        loadProducts()
    }, [])

    // Carregar categorias
    useEffect(() => {
        async function loadCategories() {
            try {
                const data = await getCategories()
                setCategories(data)
            } catch (error) {
                setError(error.message)
            }
        }

        loadCategories()
    }, [])

    // Carregar informações do restaurante
    useEffect(() => {
        async function loadRestaurant() {
            try {
                const data = await getRestaurant()

                setRestaurant(data)
                setRestaurantName(data.name)
                setRestaurantDescription(data.description || '')
            } catch (error) {
                setError(error.message)
            }
        }

        loadRestaurant()
    }, [])

    // Logout
    function handleLogout() {
        localStorage.removeItem('token')
        localStorage.removeItem('admin')
        navigate('/admin/login')
    }

    // Atualizar informações do restaurante
    async function handleUpdateRestaurant(event) {
        event.preventDefault()

        try {
            await updateRestaurant({
                name: restaurantName,
                description: restaurantDescription
            })

            const updatedRestaurant = await getRestaurant()

            setRestaurant(updatedRestaurant)
            setRestaurantName(updatedRestaurant.name)
            setRestaurantDescription(updatedRestaurant.description || '')

            alert('Informações do restaurante atualizadas com sucesso!')
        } catch (error) {
            alert(error.message)
        }
    }
    // Selecionar logo do restaurante
function handleLogoChange(event) {
    const file = event.target.files[0]

    if (!file) return

    setRestaurantLogo(file)
    setLogoPreview(URL.createObjectURL(file))
}

// Enviar logo para o Cloudinary
async function handleUploadLogo() {
    if (!restaurantLogo) {
        alert('Selecione uma imagem primeiro.')
        return
    }

    try {
        await uploadRestaurantLogo(restaurantLogo)

        const updatedRestaurant = await getRestaurant()

        setRestaurant(updatedRestaurant)
        setRestaurantLogo(null)
        setLogoPreview('')

        alert('Logo atualizado com sucesso!')
    } catch (error) {
        alert(error.message)
    }
}

    // Abrir modal de edição de produto
    function handleEditProduct(product) {
        setEditingProductId(product.id)

        setEditName(product.name)
        setEditDescription(product.description || '')
        setEditPrice(product.price)
        setEditCategoryId(String(product.category_id))
        setEditImage(null)

        setShowEditModal(true)
    }

    // Fechar modal de edição
    function handleCloseEditModal() {
        setShowEditModal(false)
        setEditingProductId(null)
        setEditImage(null)
    }

    // Cadastrar produto
    async function handleCreateProduct(event) {
        event.preventDefault()

        try {
            const data = await createProduct({
                name,
                description,
                price: Number(price),
                category_id: Number(categoryId)
            })

            if (image) {
                await uploadProductImage(data.productId, image)
            }

            setName('')
            setDescription('')
            setPrice('')
            setCategoryId('')
            setImage(null)

            const updatedProducts = await getProducts()
            setProducts(sortProducts(updatedProducts))

            alert('Produto cadastrado com sucesso!')
        } catch (error) {
            alert(error.message)
        }
    }

    // Salvar edição de produto
    async function handleSaveEdit(event) {
        event.preventDefault()

        try {
            const currentProduct = products.find(
                (product) => product.id === editingProductId
            )

            if (!currentProduct) {
                throw new Error('Produto não encontrado.')
            }

            await updateProduct(editingProductId, {
                name: editName,
                description: editDescription,
                price: Number(editPrice),
                category_id: Number(editCategoryId),
                available: currentProduct.available
            })

            if (editImage) {
                await uploadProductImage(editingProductId, editImage)
            }

            const updatedProducts = await getProducts()
            setProducts(sortProducts(updatedProducts))

            handleCloseEditModal()

            alert('Produto atualizado com sucesso!')
        } catch (error) {
            alert(error.message)
        }
    }

    // Excluir produto
    async function handleDeleteProduct(product) {
        const confirmed = window.confirm(
            `Tem certeza que deseja excluir o produto "${product.name}"?`
        )

        if (!confirmed) return

        try {
            await deleteProduct(product.id)

            const updatedProducts = await getProducts()
            setProducts(sortProducts(updatedProducts))

            alert('Produto excluído com sucesso!')
        } catch (error) {
            alert(error.message)
        }
    }

    // Alternar disponibilidade
    async function handleToggleAvailability(product) {
        try {
            const isAvailable =
                product.available === true || product.available === 1

            await updateProductAvailability(product.id, !isAvailable)

            const updatedProducts = await getProducts()
            setProducts(sortProducts(updatedProducts))
        } catch (error) {
            alert(error.message)
        }
    }

    // Cadastrar categoria
    async function handleCreateCategory(event) {
        event.preventDefault()

        try {
            await createCategory(categoryName)

            const updatedCategories = await getCategories()
            setCategories(updatedCategories)

            setCategoryName('')

            alert('Categoria cadastrada com sucesso!')
        } catch (error) {
            alert(error.message)
        }
    }

    // Iniciar edição de categoria
    function handleEditCategory(category) {
        setEditingCategoryId(category.id)
        setEditingCategoryName(category.name)
    }

    // Salvar edição de categoria
    async function handleSaveCategory(event) {
        event.preventDefault()

        try {
            await updateCategory(editingCategoryId, editingCategoryName)

            const updatedCategories = await getCategories()
            setCategories(updatedCategories)

            setEditingCategoryId(null)
            setEditingCategoryName('')

            alert('Categoria atualizada com sucesso!')
        } catch (error) {
            alert(error.message)
        }
    }

    // Excluir categoria
    async function handleDeleteCategory(category) {
        const confirmed = window.confirm(
            `Tem certeza que deseja excluir a categoria "${category.name}"?`
        )

        if (!confirmed) return

        try {
            await deleteCategory(category.id)

            const updatedCategories = await getCategories()
            setCategories(updatedCategories)

            alert('Categoria excluída com sucesso!')
        } catch (error) {
            alert(error.message)
        }
    }

    return (
        <div className="dashboard-container">

            {/* Cabeçalho */}
            <div className="dashboard-header">
                <h1 className="dashboard-title">
                    Painel administrativo
                </h1>

                <button
                    className="logout-button"
                    onClick={handleLogout}
                >
                    Sair
                </button>
            </div>

            {/* Botões de acesso às configurações */}
            <div className="dashboard-access-buttons">

                <button
                    type="button"
                    onClick={toggleRestaurantSettings}
                >
                    {showRestaurantSettings
                        ? 'Fechar informações'
                        : 'Editar restaurante'}
                </button>

                <button
                    type="button"
                    onClick={toggleCategories}
                >
                    {showCategories
                        ? 'Fechar categorias'
                        : 'Gerenciar categorias'}
                </button>

            </div>

            {/* Informações do restaurante */}
            {showRestaurantSettings && (
                <div className="product-form-section">
                    <h2>Informações do restaurante</h2>

                    <form onSubmit={handleUpdateRestaurant}>
                        <label>Nome do restaurante</label>

                        <input
                            type="text"
                            value={restaurantName}
                            onChange={(event) =>
                                setRestaurantName(event.target.value)
                            }
                            required
                        />

                        <label>Descrição do restaurante</label>

                        <textarea
                            value={restaurantDescription}
                            onChange={(event) =>
                                setRestaurantDescription(event.target.value)
                            }
                            placeholder="Conte um pouco sobre o restaurante..."
                        />
                        <label>Logo do restaurante</label>

{(logoPreview || restaurant?.logo_url) && (
    <img
        src={logoPreview || restaurant.logo_url}
        alt="Logo do restaurante"
        className="restaurant-logo-preview"
    />
)}

<input
    type="file"
    accept="image/*"
    onChange={handleLogoChange}
/>

<button
    type="button"
    onClick={handleUploadLogo}
    disabled={!restaurantLogo}
>
    Atualizar logo
</button>

                        <button type="submit">
                            Salvar informações
                        </button>
                    </form>
                </div>
            )}

            {/* Gerenciamento de categorias */}
            {showCategories && (
                <div className="product-form-section">
                    <h2>Gerenciar categorias</h2>

                    <form onSubmit={handleCreateCategory}>
                        <label>Nome da nova categoria</label>

                        <input
                            type="text"
                            placeholder="Ex: Porções"
                            value={categoryName}
                            onChange={(event) =>
                                setCategoryName(event.target.value)
                            }
                            required
                        />

                        <button type="submit">
                            Cadastrar categoria
                        </button>
                    </form>

                    <div className="categories-admin-list">
                        <h3>Categorias cadastradas</h3>

                        {categories.map((category) => (
                            <div
                                className="category-admin-card"
                                key={category.id}
                            >
                                {editingCategoryId === category.id ? (
                                    <form onSubmit={handleSaveCategory}>
                                        <input
                                            type="text"
                                            value={editingCategoryName}
                                            onChange={(event) =>
                                                setEditingCategoryName(
                                                    event.target.value
                                                )
                                            }
                                            required
                                        />

                                        <button type="submit">
                                            Salvar
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => {
                                                setEditingCategoryId(null)
                                                setEditingCategoryName('')
                                            }}
                                        >
                                            Cancelar
                                        </button>
                                    </form>
                                ) : (
                                    <>
                                        <span>{category.name}</span>

                                        <div className="category-admin-actions">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    handleEditCategory(category)
                                                }
                                            >
                                                Editar
                                            </button>

                                            <button
                                                type="button"
                                                className="delete-button"
                                                onClick={() =>
                                                    handleDeleteCategory(category)
                                                }
                                            >
                                                Excluir
                                            </button>
                                        </div>
                                    </>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Cadastro de produtos */}
            <div className="product-form-section">
                <h2>Cadastrar novo produto</h2>

                <form onSubmit={handleCreateProduct}>
                    <label>Nome do produto</label>

                    <input
                        type="text"
                        placeholder="Ex: X-Bacon"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        required
                    />

                    <label>Descrição</label>

                    <textarea
                        placeholder="Descreva o produto..."
                        value={description}
                        onChange={(event) =>
                            setDescription(event.target.value)
                        }
                        required
                    />

                    <label>Preço</label>

                    <input
                        type="number"
                        step="0.01"
                        min="0.01"
                        placeholder="Ex: 25.90"
                        value={price}
                        onChange={(event) => setPrice(event.target.value)}
                        required
                    />

                    <label>Imagem do produto</label>

                    <input
                        type="file"
                        accept="image/*"
                        onChange={(event) =>
                            setImage(event.target.files[0] || null)
                        }
                    />

                    <label>Categoria</label>

                    <select
                        value={categoryId}
                        onChange={(event) =>
                            setCategoryId(event.target.value)
                        }
                        required
                    >
                        <option value="">Selecione uma categoria</option>

                        {categories.map((category) => (
                            <option key={category.id} value={category.id}>
                                {category.name}
                            </option>
                        ))}
                    </select>

                    <button type="submit">
                        Cadastrar produto
                    </button>
                </form>
            </div>

            {/* Lista de produtos */}
            {loading && <p>Carregando produtos...</p>}

            {error && <p>{error}</p>}

            {!loading && !error && (
                <div className="products-section">
                    <h2>Produtos cadastrados</h2>

                    {products.length === 0 ? (
                        <p>Nenhum produto cadastrado.</p>
                    ) : (
                        products.map((product) => {
                            const isAvailable =
                                product.available === true ||
                                product.available === 1

                            return (
                                <div
                                    className="product-card"
                                    key={product.id}
                                >
                                    {product.image_url && (
                                        <img
                                            src={product.image_url}
                                            alt={product.name}
                                            className={`product-image ${
                                                !isAvailable
                                                    ? 'product-unavailable'
                                                    : ''
                                            }`}
                                        />
                                    )}

                                    <h3>{product.name}</h3>

                                    <p>{product.description}</p>

                                    <p>R$ {product.price}</p>

                                    <p>
                                        Status: {isAvailable
                                            ? 'Disponível'
                                            : 'Indisponível'}
                                    </p>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleToggleAvailability(product)
                                        }
                                    >
                                        {isAvailable
                                            ? 'Marcar como indisponível'
                                            : 'Marcar como disponível'}
                                    </button>

                                    <div className="product-actions">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleEditProduct(product)
                                            }
                                        >
                                            Editar
                                        </button>

                                        <button
                                            type="button"
                                            className="delete-button"
                                            onClick={() =>
                                                handleDeleteProduct(product)
                                            }
                                        >
                                            Excluir
                                        </button>
                                    </div>
                                </div>
                            )
                        })
                    )}
                </div>
            )}

            {/* Modal de edição de produto */}
            {showEditModal && (
                <div
                    className="modal-overlay"
                    onClick={handleCloseEditModal}
                >
                    <div
                        className="edit-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="edit-modal-title"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <h2 id="edit-modal-title">
                            Editar produto
                        </h2>

                        <form onSubmit={handleSaveEdit}>
                            <label>Nome do produto</label>

                            <input
                                type="text"
                                value={editName}
                                onChange={(event) =>
                                    setEditName(event.target.value)
                                }
                                required
                            />

                            <label>Descrição</label>

                            <textarea
                                value={editDescription}
                                onChange={(event) =>
                                    setEditDescription(event.target.value)
                                }
                                required
                            />

                            <label>Preço</label>

                            <input
                                type="number"
                                step="0.01"
                                min="0.01"
                                value={editPrice}
                                onChange={(event) =>
                                    setEditPrice(event.target.value)
                                }
                                required
                            />

                            <label>Categoria</label>

                            <select
                                value={editCategoryId}
                                onChange={(event) =>
                                    setEditCategoryId(event.target.value)
                                }
                                required
                            >
                                <option value="">
                                    Selecione uma categoria
                                </option>

                                {categories.map((category) => (
                                    <option
                                        key={category.id}
                                        value={category.id}
                                    >
                                        {category.name}
                                    </option>
                                ))}
                            </select>

                            <label>Nova imagem (opcional)</label>

                            <input
                                type="file"
                                accept="image/*"
                                onChange={(event) =>
                                    setEditImage(
                                        event.target.files[0] || null
                                    )
                                }
                            />

                            <div className="modal-buttons">
                                <button
                                    type="button"
                                    onClick={handleCloseEditModal}
                                >
                                    Cancelar
                                </button>

                                <button type="submit">
                                    Salvar alterações
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

        </div>
    )
}

export default Dashboard
