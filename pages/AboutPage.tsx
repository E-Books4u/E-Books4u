
import React from 'react';

const AboutPage: React.FC = () => {
    const teamMembers = [
        { name: 'Jane Doe', role: 'Founder & CEO', avatar: 'https://i.pravatar.cc/150?u=jane' },
        { name: 'John Smith', role: 'Head of Technology', avatar: 'https://i.pravatar.cc/150?u=john' },
        { name: 'Emily White', role: 'Lead Editor', avatar: 'https://i.pravatar.cc/150?u=emily' },
    ];

    return (
        <div className="bg-white dark:bg-gray-900">
            <div className="py-12 px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-base font-semibold text-primary-600 dark:text-primary-400 tracking-wide uppercase">About Us</h2>
                    <p className="mt-2 text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">
                        Empowering Digital Readers and Independent Authors
                    </p>
                    <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500 dark:text-gray-400">
                        Our mission is to build a vibrant ecosystem where technology and literature converge, making great stories accessible to everyone, everywhere.
                    </p>
                </div>
            </div>

            <div className="pb-16 bg-gray-50 dark:bg-gray-800/50 lg:pb-24 rounded-lg">
                <div className="relative z-0 lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-3 lg:gap-8">
                    <div className="relative lg:-my-8">
                        <div aria-hidden="true" className="hidden lg:block absolute inset-x-0 top-0 h-1/2 bg-white dark:bg-gray-900" />
                        <div className="mx-auto max-w-md px-4 sm:max-w-3xl sm:px-6 lg:p-0 lg:h-full">
                            <div className="aspect-w-10 aspect-h-6 rounded-xl shadow-xl overflow-hidden sm:aspect-w-16 sm:aspect-h-7 lg:aspect-none lg:h-full">
                                <img
                                    className="object-cover lg:h-full lg:w-full"
                                    src="https://picsum.photos/seed/about-us/600/800"
                                    alt="Our brand story"
                                />
                            </div>
                        </div>
                    </div>
                    <div className="mt-12 lg:m-0 lg:col-span-2 lg:pl-8">
                        <div className="mx-auto max-w-md px-4 sm:max-w-2xl sm:px-6 lg:px-0 lg:py-20 lg:max-w-none">
                            <blockquote>
                                <div>
                                    <p className="text-2xl font-medium text-gray-900 dark:text-white">
                                        "We started EbookStore AI with a simple belief: that technology, especially AI, could democratize the world of publishing. We wanted to create a platform that not only connects readers with incredible books but also provides independent authors with the tools they need to succeed."
                                    </p>
                                </div>
                                <footer className="mt-6">
                                    <p className="text-base font-medium text-gray-900 dark:text-white">Jane Doe</p>
                                    <p className="text-base font-medium text-primary-600 dark:text-primary-400">Founder & CEO</p>
                                </footer>
                            </blockquote>
                        </div>
                    </div>
                </div>
            </div>

            <div className="py-16 lg:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white">Meet Our Team</h2>
                        <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-500 dark:text-gray-400">
                            A passionate group of developers, editors, and book lovers dedicated to changing the way we read.
                        </p>
                    </div>
                    <ul role="list" className="mt-12 mx-auto grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:gap-x-8">
                        {teamMembers.map((person) => (
                            <li key={person.name} className="text-center">
                                <img className="mx-auto h-24 w-24 rounded-full" src={person.avatar} alt="" />
                                <h3 className="mt-6 text-base font-medium text-gray-900 dark:text-white">{person.name}</h3>
                                <dl className="mt-1 flex-grow flex flex-col justify-between">
                                    <dt className="sr-only">Role</dt>
                                    <dd className="text-sm text-gray-500 dark:text-gray-400">{person.role}</dd>
                                </dl>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default AboutPage;
