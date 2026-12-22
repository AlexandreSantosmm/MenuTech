
import { useState, useEffect } from 'react'
import ProductCard from "../Components/ProductCard";
import {
    getProducts,
    getCategories,
    getRestaurant
} from '../services/api'
import './Menu.css'

function Menu() {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const [categories, setCategories] = useState([])
    const [selectedCategory, setSelectedCategory] = useState(0)
    const [sortOrder, setSortOrder] = useState('default')

    const [restaurant, setRestaurant] = useState(null)

    useEffect(() => {
        async function loadProducts() {
            try {
                const productsData = await getProducts()
                const categoriesData = await getCategories()

                setProducts(productsData)
                setCategories(categoriesData)

            } catch (err) {
                console.error(err)
                setError('Não foi possível carregar os dados do cardápio.')

            } finally {
                setLoading(false)
            }
        }

        async function loadRestaurant() {
            try {
                const restaurantData = await getRestaurant()
                setRestaurant(restaurantData)

            } catch (err) {
                console.error('Erro ao carregar restaurante:', err)
            }
        }

        loadProducts()
        loadRestaurant()
    }, [])

    const filteredProducts = selectedCategory === 0
        ? products
        : products.filter(
            (product) =>
                Number(product.category_id) === Number(selectedCategory)
        )

    const sortedProducts = [...filteredProducts].sort((a, b) => {
        const aAvailable = a.available === true || a.available === 1
        const bAvailable = b.available === true || b.available === 1

        // Produtos disponíveis primeiro
        if (aAvailable !== bAvailable) {
            return Number(bAvailable) - Number(aAvailable)
        }

        // Ordenação por preço
        if (sortOrder === 'price-asc') {
            return Number(a.price) - Number(b.price)
        }

        if (sortOrder === 'price-desc') {
            return Number(b.price) - Number(a.price)
        }

        return 0
    })

    return (
        <main className="menu-page">


<header className="menu-header">

    <div className="menu-header-top">
        <span className="brand">MenuTech</span>
        <span className="menu-tag">CARDÁPIO DIGITAL</span>
    </div>

    <div className="restaurant-header">

        {restaurant?.logo_url && (
            <img
                src={restaurant.logo_url}
                alt={`Logo ${restaurant.name}`}
                className="restaurant-menu-logo"
            />
        )}

        <div className="restaurant-info">

            <span className="restaurant-welcome">
                SEJA BEM-VINDO
            </span>

            <h1>
                {restaurant?.name || 'Nosso Restaurante'}
            </h1>

            {restaurant?.description && (
                <p>{restaurant.description}</p>
            )}

        </div>

    </div>

</header>


            <section className="menu-content">

                <h2>Nosso cardápio</h2>

                <div className="categories-list">

                    <button
                        className={
                            selectedCategory === 0
                                ? 'category-active'
                                : ''
                        }
                        onClick={() => setSelectedCategory(0)}
                    >
                        Todos
                    </button>

                    {categories.map((category) => (
                        <button
                            key={category.id}
                            className={
                                Number(selectedCategory) === Number(category.id)
                                    ? 'category-active'
                                    : ''
                            }
                            onClick={() => setSelectedCategory(category.id)}
                        >
                            {category.name}
                        </button>
                    ))}

                    <div className="sort-container">
                        <label htmlFor="sort">Ordenar por:</label>

                        <select
                            id="sort"
                            value={sortOrder}
                            onChange={(event) =>
                                setSortOrder(event.target.value)
                            }
                        >
                            <option value="default">Padrão</option>
                            <option value="price-asc">Menor preço</option>
                            <option value="price-desc">Maior preço</option>
                        </select>
                    </div>

                </div>

                <div className="products-list">

                    {loading ? (
                        <p>Carregando produtos...</p>

                    ) : error ? (
                        <p>{error}</p>

                    ) : sortedProducts.length === 0 ? (
                        <p>Nenhum produto encontrado.</p>

                    ) : (
                        sortedProducts.map((product) => (
                            <ProductCard
                                key={product.id}
                                name={product.name}
                                description={product.description}
                                price={product.price}
                                image_url={product.image_url}
                                available={
                                    product.available === true ||
                                    product.available === 1
                                }
                            />
                        ))
                    )}

                </div>

            </section>

        </main>
    )
}

export default Menu
