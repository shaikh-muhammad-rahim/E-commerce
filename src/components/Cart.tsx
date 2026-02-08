import { X, Plus, Minus, Trash2 } from 'lucide-react';

function Cart({ isOpen, onClose, cart, onRemove, onUpdateQuantity }) {
  const getTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black bg-opacity-50 transition-opacity" onClick={onClose}></div>

      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl transform transition-transform">
        <div className="h-full flex flex-col">
          <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white p-6 flex justify-between items-center">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              🛒 Your Cart
            </h2>
            <button
              onClick={onClose}
              className="bg-white bg-opacity-20 p-2 rounded-full hover:bg-opacity-30 transition-all"
            >
              <X size={24} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {cart.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-gray-400">
                <div className="text-6xl mb-4">🛍️</div>
                <p className="text-xl font-semibold">Your cart is empty!</p>
                <p className="text-sm mt-2">Add some awesome products!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {cart.map(item => (
                  <div key={item.id} className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-4 shadow-md">
                    <div className="flex gap-4">
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        className="w-20 h-20 object-cover rounded-xl bg-white"
                      />
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-800 mb-1 line-clamp-1">
                          {item.title}
                        </h3>
                        <p className="text-green-600 font-bold text-lg">
                          ${item.price}
                        </p>

                        <div className="flex items-center gap-3 mt-2">
                          <div className="flex items-center gap-2 bg-white rounded-full shadow-md">
                            <button
                              onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                              className="p-2 hover:bg-red-100 rounded-full transition-colors"
                            >
                              <Minus size={16} className="text-red-500" />
                            </button>
                            <span className="font-bold text-lg w-8 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                              className="p-2 hover:bg-green-100 rounded-full transition-colors"
                            >
                              <Plus size={16} className="text-green-500" />
                            </button>
                          </div>

                          <button
                            onClick={() => onRemove(item.id)}
                            className="p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors shadow-md"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {cart.length > 0 && (
            <div className="border-t border-gray-200 p-6 bg-gray-50">
              <div className="flex justify-between items-center mb-4">
                <span className="text-xl font-bold text-gray-700">Total:</span>
                <span className="text-3xl font-bold text-green-600">
                  ${getTotal()}
                </span>
              </div>
              <button className="w-full bg-gradient-to-r from-green-400 to-blue-500 text-white font-bold py-4 px-6 rounded-full hover:from-green-500 hover:to-blue-600 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105">
                Checkout 🎉
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Cart;
