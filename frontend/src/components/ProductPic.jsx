export default function ProductPic({ p }) {
    return (
        <div className={'product-pic ' + p.category.toLowerCase()}>
            {p.image ? (
                <img
                    src={p.image}
                    alt={p.name}
                    className="product-image"
                />
            ) : (
                p.emoji || '🌾'
            )}
        </div>
    );
}