import { ShoppingBag, Star } from 'lucide-react';

function ProductCard({ product, onAddToCart }) {
  return (
    <div className="bg-white rounded-3xl shadow-lg overflow-hidden transform hover:scale-105 transition-all duration-300 hover:shadow-2xl">
      <div className="relative bg-gradient-to-br from-yellow-100 to-orange-100 h-48 overflow-hidden">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-full object-contain p-4"
        />
        <div className="absolute top-2 right-2 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full font-bold text-sm flex items-center gap-1 shadow-md">
          <Star size={16} fill="currentColor" />
          {product.rating.toFixed(1)}
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-bold text-lg mb-2 text-gray-800 line-clamp-2 h-14">
          {product.title}
        </h3>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="text-3xl font-bold text-green-600">
              ${product.price}
            </span>
            {product.discountPercentage > 0 && (
              <div className="text-xs text-red-500 font-semibold">
                {product.discountPercentage.toFixed(0)}% OFF!
              </div>
            )}
          </div>
        </div>

        <button
          onClick={() => onAddToCart(product)}
          className="w-full bg-gradient-to-r from-green-400 to-blue-500 text-white font-bold py-3 px-6 rounded-full hover:from-green-500 hover:to-blue-600 transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-2 transform hover:scale-105"
        >
          <ShoppingBag size={20} />
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
