
function ProductCard({ name, description, price, image_url, available }) {
    const formattedPrice = Number(
        String(price).replace(',', '.')
    ).toFixed(2).replace('.', ',')

    return (
        <article className={`product-card ${!available ? 'product-unavailable' : ''}`}>

            {image_url ? (
                <div className="product-image-container">
                    <img
                        src={image_url}
                        alt={name}
                        className={!available ? 'image-unavailable' : ''}
                    />
                </div>
            ) : (
                <div className="product-image-placeholder">
                    <span>Imagem não disponível</span>
                </div>
            )}

            <div className="product-card-content">

                <div className="product-card-title">
                    <h3>{name}</h3>

                    <span className={available ? 'available' : 'unavailable'}>
                        {available ? 'Disponível' : 'Indisponível'}
                    </span>
                </div>

                {description && (
                    <p>{description}</p>
                )}

                <div className="product-card-footer">
                    <strong>R$ {formattedPrice}</strong>
                </div>

            </div>

        </article>
    )
}

export default ProductCard
