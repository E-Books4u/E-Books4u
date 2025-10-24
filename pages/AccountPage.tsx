
import React, { useContext } from 'react';
import { AppContext, Page } from '../context/AppContext';
import { books } from '../data/mockData';

const AccountPage: React.FC = () => {
    const { navigateTo } = useContext(AppContext);
    
    // Mock data for purchased books
    const purchasedBooks = books.slice(0, 4); // Increased to show variety
    const orderHistory = [
        { id: 'ORDER-123', date: '2023-08-15', total: 44.98, items: [purchasedBooks[0], purchasedBooks[1]] },
        { id: 'ORDER-124', date: '2023-07-20', total: 15.00, items: [purchasedBooks[2]] },
    ];

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-4xl">My Account</h1>
            <p className="mt-2 text-lg text-gray-500 dark:text-gray-400">Welcome back, User!</p>

            <div className="mt-10 space-y-12">
                <section>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">My eBooks</h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Download your purchased books anytime.</p>
                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                        {purchasedBooks.map(book => (
                            <div key={book.id} className="group relative flex flex-col">
                                <div className="aspect-w-3 aspect-h-4 overflow-hidden rounded-lg bg-gray-200">
                                    <img src={book.coverImage} alt={book.title} className="object-cover" />
                                </div>
                                <div className="mt-2 flex-1">
                                    <h3 className="text-sm font-medium text-gray-900 dark:text-white">{book.title}</h3>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">{book.author}</p>
                                </div>
                                <div className="mt-2 flex flex-col gap-2">
                                    <button className="w-full text-sm py-2 px-3 rounded-md bg-primary-600 text-white hover:bg-primary-700 transition-colors">
                                        Download eBook
                                    </button>
                                    {book.includesAudiobook && (
                                        <button className="w-full text-sm py-2 px-3 rounded-md bg-gray-700 text-white hover:bg-gray-800 dark:bg-gray-600 dark:hover:bg-gray-500 transition-colors">
                                            Listen Now
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Order History</h2>
                     <div className="mt-6 flow-root">
                        <div className="-my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
                        <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
                            <table className="min-w-full divide-y divide-gray-300 dark:divide-gray-700">
                            <thead>
                                <tr>
                                <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 dark:text-white sm:pl-0">Order ID</th>
                                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900 dark:text-white">Date</th>
                                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900 dark:text-white">Total</th>
                                <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-0">
                                    <span className="sr-only">View</span>
                                </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                                {orderHistory.map((order) => (
                                <tr key={order.id}>
                                    <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 dark:text-white sm:pl-0">{order.id}</td>
                                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 dark:text-gray-400">{order.date}</td>
                                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 dark:text-gray-400">${order.total.toFixed(2)}</td>
                                    <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-0">
                                    <button className="text-primary-600 hover:text-primary-900 dark:text-primary-400 dark:hover:text-primary-200">View Details</button>
                                    </td>
                                </tr>
                                ))}
                            </tbody>
                            </table>
                        </div>
                        </div>
                    </div>
                </section>
                
                <section>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Account Details</h2>
                    <div className="mt-6 p-6 border dark:border-gray-700 rounded-lg">
                        <p className="text-gray-500">This is where users would manage their profile, saved addresses, payment methods, and password. In this demo, this section is static.</p>
                        <button className="mt-4 text-sm py-2 px-3 rounded-md border dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700">
                            Edit Profile
                        </button>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default AccountPage;