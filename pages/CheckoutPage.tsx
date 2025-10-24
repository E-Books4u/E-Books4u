
import React, { useContext, useState } from 'react';
import { AppContext, Page } from '../context/AppContext';

const CheckoutPage: React.FC = () => {
    const { cart, cartTotal, navigateTo } = useContext(AppContext);
    const [isProcessing, setIsProcessing] = useState(false);
    const [orderPlaced, setOrderPlaced] = useState(false);

    const handlePlaceOrder = (e: React.FormEvent) => {
        e.preventDefault();
        setIsProcessing(true);
        // Simulate payment processing
        setTimeout(() => {
            setIsProcessing(false);
            setOrderPlaced(true);
            // In a real app, you would clear the cart here after successful payment.
        }, 2000);
    };

    if (orderPlaced) {
        return (
            <div className="max-w-2xl mx-auto text-center py-20">
                <h1 className="text-3xl font-extrabold tracking-tight text-green-500 sm:text-4xl">Thank you for your order!</h1>
                <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">Your eBooks are ready for download. A confirmation email has been sent.</p>
                <div className="mt-8">
                    <button onClick={() => navigateTo(Page.ACCOUNT)} className="px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700">
                        Go to Your Account
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-gray-50 dark:bg-gray-900">
            <div className="mx-auto max-w-2xl px-4 pt-16 pb-24 sm:px-6 lg:max-w-7xl lg:px-8">
                <h2 className="sr-only">Checkout</h2>

                <form onSubmit={handlePlaceOrder} className="lg:grid lg:grid-cols-2 lg:gap-x-12 xl:gap-x-16">
                    <div>
                        <div>
                            <h2 className="text-lg font-medium text-gray-900 dark:text-white">Contact information</h2>
                            <div className="mt-4">
                                <label htmlFor="email-address" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email address</label>
                                <div className="mt-1">
                                    <input type="email" id="email-address" name="email-address" autoComplete="email" className="block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm bg-white dark:bg-gray-700" />
                                </div>
                            </div>
                        </div>

                        <div className="mt-10 border-t border-gray-200 dark:border-gray-700 pt-10">
                            <h2 className="text-lg font-medium text-gray-900 dark:text-white">Payment details</h2>
                            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">This is a simulated payment gateway. No real transaction will occur.</p>
                            <div className="mt-6 grid grid-cols-4 gap-x-4 gap-y-6">
                                <div className="col-span-4">
                                    <label htmlFor="card-number" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Card number</label>
                                    <div className="mt-1">
                                        <input type="text" id="card-number" name="card-number" autoComplete="cc-number" placeholder="0000 0000 0000 0000" className="block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm bg-white dark:bg-gray-700" />
                                    </div>
                                </div>
                                <div className="col-span-4">
                                    <label htmlFor="name-on-card" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Name on card</label>
                                    <div className="mt-1">
                                        <input type="text" id="name-on-card" name="name-on-card" autoComplete="cc-name" className="block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm bg-white dark:bg-gray-700" />
                                    </div>
                                </div>
                                <div className="col-span-3">
                                    <label htmlFor="expiration-date" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Expiration date (MM/YY)</label>
                                    <div className="mt-1">
                                        <input type="text" name="expiration-date" id="expiration-date" autoComplete="cc-exp" placeholder="MM/YY" className="block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm bg-white dark:bg-gray-700" />
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="cvc" className="block text-sm font-medium text-gray-700 dark:text-gray-300">CVC</label>
                                    <div className="mt-1">
                                        <input type="text" name="cvc" id="cvc" autoComplete="csc" placeholder="123" className="block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm bg-white dark:bg-gray-700" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-10 lg:mt-0">
                        <h2 className="text-lg font-medium text-gray-900 dark:text-white">Order summary</h2>
                        <div className="mt-4 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-sm">
                            <ul role="list" className="divide-y divide-gray-200 dark:divide-gray-700">
                                {cart.map(item => (
                                    <li key={item.book.id} className="flex py-6 px-4 sm:px-6">
                                        <div className="flex-shrink-0">
                                            <img src={item.book.coverImage} alt={item.book.title} className="w-20 rounded-md" />
                                        </div>
                                        <div className="ml-6 flex flex-1 flex-col">
                                            <div className="flex">
                                                <div className="min-w-0 flex-1">
                                                    <h4 className="text-sm font-medium text-gray-800 dark:text-white">{item.book.title}</h4>
                                                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{item.book.author}</p>
                                                </div>
                                            </div>
                                            <div className="flex flex-1 items-end justify-between pt-2">
                                                <p className="mt-1 text-sm font-medium text-gray-900 dark:text-white">${item.book.price.toFixed(2)}</p>
                                                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Qty {item.quantity}</p>
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                            <dl className="space-y-6 border-t border-gray-200 dark:border-gray-700 py-6 px-4 sm:px-6">
                                <div className="flex items-center justify-between">
                                    <dt className="text-sm">Subtotal</dt>
                                    <dd className="text-sm font-medium text-gray-900 dark:text-white">${cartTotal.toFixed(2)}</dd>
                                </div>
                                <div className="flex items-center justify-between border-t border-gray-200 dark:border-gray-600 pt-6">
                                    <dt className="text-base font-medium">Total</dt>
                                    <dd className="text-base font-medium text-gray-900 dark:text-white">${cartTotal.toFixed(2)}</dd>
                                </div>
                            </dl>
                            <div className="border-t border-gray-200 dark:border-gray-700 py-6 px-4 sm:px-6">
                                <button type="submit" disabled={isProcessing} className="w-full rounded-md border border-transparent bg-primary-600 px-4 py-3 text-base font-medium text-white shadow-sm hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-gray-50 dark:focus:ring-offset-gray-800 disabled:bg-primary-300 dark:disabled:bg-primary-800 disabled:cursor-not-allowed">
                                    {isProcessing ? 'Processing...' : 'Place order'}
                                </button>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CheckoutPage;
