
import React, { useContext } from 'react';
import { AppContext, Page } from '../context/AppContext';
import { RobotIcon } from './icons';

const Footer: React.FC = () => {
    const { navigateTo } = useContext(AppContext);

    const SocialIcon: React.FC<{ href: string, children: React.ReactNode }> = ({ href, children }) => (
        <a href={href} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors duration-200">
            {children}
        </a>
    );

    const FooterLink: React.FC<{ page: Page, text: string }> = ({ page, text }) => (
        <li>
            <button onClick={() => navigateTo(page)} className="hover:underline">
                {text}
            </button>
        </li>
    );

    return (
        <footer className="bg-gray-800 dark:bg-gray-950 text-gray-300">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="mb-6 md:mb-0">
                        <button onClick={() => navigateTo(Page.HOME)} className="flex items-center gap-2 mb-4">
                            <RobotIcon className="h-8 w-8 text-primary-400" />
                            <span className="text-xl font-bold text-white">EbookStore AI</span>
                        </button>
                        <p className="text-gray-400 text-sm">Discover, Download & Read the Best eBooks Instantly.</p>
                        <div className="flex space-x-4 mt-6">
                            <SocialIcon href="#">
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
                            </SocialIcon>
                            <SocialIcon href="#">
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.71v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg>
                            </SocialIcon>
                             <SocialIcon href="#">
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12.013c0 4.933 3.56 9.06 8.31 9.87v-6.98h-2.49v-2.89h2.49v-2.12c0-2.48 1.46-3.86 3.74-3.86 1.09 0 2.22.19 2.22.19v2.46h-1.25c-1.23 0-1.62.77-1.62 1.56v1.84h2.77l-.44 2.89h-2.33v6.98C18.44 21.073 22 16.946 22 12.013 22 6.477 17.523 2 12 2z" clipRule="evenodd" /></svg>
                            </SocialIcon>
                        </div>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold text-white tracking-wider uppercase">Quick Links</h3>
                        <ul className="mt-4 space-y-2 text-sm">
                           <FooterLink page={Page.SHOP} text="Shop eBooks" />
                           <FooterLink page={Page.BLOG} text="Blog" />
                           <FooterLink page={Page.ABOUT} text="About Us" />
                           <FooterLink page={Page.CONTACT} text="Contact Us" />
                        </ul>
                    </div>
                     <div>
                        <h3 className="text-sm font-semibold text-white tracking-wider uppercase">Categories</h3>
                        <ul className="mt-4 space-y-2 text-sm">
                           <li><a href="#" className="hover:underline">Fiction</a></li>
                           <li><a href="#" className="hover:underline">Business</a></li>
                           <li><a href="#" className="hover:underline">Self-Help</a></li>
                           <li><a href="#" className="hover:underline">Tech</a></li>
                           <li><a href="#" className="hover:underline">Finance</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold text-white tracking-wider uppercase">Newsletter</h3>
                        <p className="mt-4 text-sm text-gray-400">Subscribe to our newsletter for the latest updates and offers.</p>
                        <form className="mt-4 sm:flex sm:max-w-md">
                            <label htmlFor="email-address" className="sr-only">Email address</label>
                            <input type="email" name="email-address" id="email-address" autoComplete="email" required className="w-full min-w-0 appearance-none rounded-md border-0 bg-white/5 px-3 py-2 text-base text-white shadow-sm ring-1 ring-inset ring-white/10 placeholder:text-gray-500 focus:ring-2 focus:ring-inset focus:ring-primary-500 sm:w-64 sm:text-sm sm:leading-6 xl:w-full" placeholder="Enter your email" />
                            <div className="mt-3 sm:ml-4 sm:mt-0 sm:flex-shrink-0">
                                <button type="submit" className="flex w-full items-center justify-center rounded-md bg-primary-500 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-primary-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500">Subscribe</button>
                            </div>
                        </form>
                    </div>
                </div>
                <div className="mt-12 border-t border-gray-700 pt-8 text-center text-sm">
                    <p>&copy; {new Date().getFullYear()} EbookStore AI. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
