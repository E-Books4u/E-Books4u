
import React, { useContext } from 'react';
import { AppContext, Page } from '../context/AppContext';
import { TrashIcon, HeadphonesIcon } from '../components/icons';
import { CartItem } from '../types';

const CartPage: React.FC = () => {
  const { cart, removeFromCart, updateCartQuantity, cartTotal, navigateTo } = useContext(AppContext);

  const CartItemRow: React.FC<{ item: CartItem }> = ({ item }) => (
    <li className="flex py-6 sm:py-10">
      <div className="flex-shrink-0">
        <img
          src={item.book.coverImage}
          alt={item.book.title}
          className="h-24 w-24 rounded-md object-cover object-center sm:h-48 sm:w-48"
        />
      </div>

      <div className="ml-4 flex flex-1 flex-col justify-between sm:ml-6">
        <div className="relative pr-9 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:pr-0">
          <div>
            <h3 className="text-lg">
              <button onClick={() => navigateTo(Page.BOOK_DETAIL, item.book.id)} className="font-semibold text-gray-800 dark:text-white hover:text-primary-500">
                {item.book.title}
              </button>
            </h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{item.book.author}</p>
             {item.book.includesAudiobook && (
              <div className="mt-2 flex items-center text-xs text-primary-600 dark:text-primary-400">
                <HeadphonesIcon className="w-4 h-4 mr-1.5" />
                <span>Audiobook included</span>
              </div>
            )}
            <p className="mt-2 text-lg font-bold text-gray-900 dark:text-white">${item.book.price.toFixed(2)}</p>
          </div>

          <div className="mt-4 sm:mt-0 sm:pr-9">
            <label htmlFor={`quantity-${item.book.id}`} className="sr-only">
              Quantity, {item.book.title}
            </label>
            <input
              id={`quantity-${item.book.id}`}
              name={`quantity-${item.book.id}`}
              type="number"
              min="1"
              value={item.quantity}
              onChange={(e) => updateCartQuantity(item.book.id, parseInt(e.target.value, 10))}
              className="w-20 rounded-md border border-gray-300 dark:border-gray-600 py-1.5 text-left text-base leading-5 font-medium shadow-sm focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500 sm:text-sm bg-white dark:bg-gray-700"
            />
          </div>
        </div>

        <div className="mt-4 flex text-sm">
          <button
            type="button"
            onClick={() => removeFromCart(item.book.id)}
            className="flex items-center text-red-500 hover:text-red-700"
          >
            <TrashIcon className="h-5 w-5 mr-1" />
            <span>Remove</span>
          </button>
        </div>
      </div>
    </li>
  );

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-4xl">Shopping Cart</h1>
      
      {cart.length === 0 ? (
        <div className="mt-12 text-center">
            <p className="text-xl text-gray-500">Your cart is empty.</p>
            <button
              onClick={() => navigateTo(Page.SHOP)}
              className="mt-6 inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              Continue Shopping
            </button>
        </div>
      ) : (
        <div className="mt-12 lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-12 xl:gap-x-16">
          <section aria-labelledby="cart-heading" className="lg:col-span-7">
            <h2 id="cart-heading" className="sr-only">Items in your shopping cart</h2>
            <ul role="list" className="divide-y divide-gray-200 dark:divide-gray-700 border-b border-t border-gray-200 dark:border-gray-700">
              {cart.map(item => <CartItemRow key={item.book.id} item={item} />)}
            </ul>
          </section>

          <section
            aria-labelledby="summary-heading"
            className="mt-16 rounded-lg bg-gray-100 dark:bg-gray-800 px-4 py-6 sm:p-6 lg:col-span-5 lg:mt-0 lg:p-8"
          >
            <h2 id="summary-heading" className="text-lg font-medium text-gray-900 dark:text-white">Order summary</h2>
            
            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-600 dark:text-gray-300">Subtotal</p>
                <p className="text-sm font-medium text-gray-900 dark:text-white">${cartTotal.toFixed(2)}</p>
              </div>
              <div className="border-t border-gray-200 dark:border-gray-600 pt-4">
                  <div className="flex items-center justify-between text-base font-medium text-gray-900 dark:text-white">
                      <p>Order total</p>
                      <p>${cartTotal.toFixed(2)}</p>
                  </div>
              </div>
            </div>
            
            <div className="mt-6">
                <div className="mt-4">
                    <label htmlFor="discount-code" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Discount code
                    </label>
                    <div className="flex space-x-4 mt-1">
                        <input
                            type="text"
                            id="discount-code"
                            name="discount-code"
                            className="block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm bg-white dark:bg-gray-700"
                        />
                        <button
                            type="submit"
                            className="rounded-md bg-gray-200 dark:bg-gray-600 px-4 text-sm font-medium text-gray-600 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-gray-50 dark:focus:ring-offset-gray-800"
                        >
                            Apply
                        </button>
                    </div>
                </div>
            </div>

            <div className="mt-6">
              <button
                onClick={() => navigateTo(Page.CHECKOUT)}
                className="w-full rounded-md border border-transparent bg-primary-600 px-4 py-3 text-base font-medium text-white shadow-sm hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-gray-50 dark:focus:ring-offset-gray-800"
              >
                Checkout
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};

export default CartPage;