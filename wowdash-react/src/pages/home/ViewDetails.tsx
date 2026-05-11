import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumb } from '@/components/Breadcrumb';

const ViewDetails = () => {
    useEffect(() => {
        // Adjust Textarea Height depending of text lines(default height 40px) Js Start
        function adjustHeight(textarea: HTMLTextAreaElement) {
            // Calculate the scroll height of the content
            const scrollHeight = textarea.scrollHeight;

            // Set the textarea height to the scroll height, but not exceeding the maximum height
            if (scrollHeight > 44 && scrollHeight <= 60) {
                textarea.style.height = scrollHeight + 'px';
            } else if (scrollHeight > 60) {
                textarea.setAttribute('style', 'height: 60px !important;');
            }
        }

        // Attach adjustHeight to all relevant textareas
        const textareas = document.querySelectorAll<HTMLTextAreaElement>('.textarea-max-height');
        textareas.forEach((textarea) => {
            textarea.addEventListener('input', () => adjustHeight(textarea));
        });
        // Adjust Textarea Height depending of text lines(default height 40px) Js End
    }, []);

    return (
        <>
            <Breadcrumb title="Email" subTitle="Components / Email" />

            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                <div className="col-span-12 xl:col-span-4 2xl:col-span-3">
                    <div className="card h-full p-0 border-0">
                        <div className="card-body p-6">
                            <button type="button" className="btn bg-primary-600 hover:bg-primary-700 text-white dark:text-white text-sm btn-sm px-3 py-3 w-full rounded-lg flex items-center gap-2 mb-4" data-bs-toggle="modal" data-bs-target="#exampleModal">
                                <iconify-icon icon="fa6-regular:square-plus" className="icon text-lg line-height-1"></iconify-icon>
                                Compose
                            </button>

                            <div className="mt-4">
                                <ul>
                                    <li className="item-active mb-1.5">
                                        <Link to="/email" className="hover:bg-primary-50 dark:hover:bg-primary-800/25 group hover:text-neutral-900 px-2.5 py-2.5 w-full rounded-lg text-neutral-600 flex items-center">
                                            <span className="flex items-center gap-2.5 justify-between w-full">
                                                <span className="flex items-center gap-2.5">
                                                    <span className="icon text-2xl line-height-1 flex group-hover:text-primary-600"><iconify-icon icon="uil:envelope" className="icon line-height-1"></iconify-icon></span>
                                                    <span className="font-semibold">Inbox</span>
                                                </span>
                                                <span className="font-medium">800</span>
                                            </span>
                                        </Link>
                                    </li>
                                    <li className="mb-1.5">
                                        <Link to="/starred" className="hover:bg-primary-50 dark:hover:bg-primary-800/25 group hover:text-neutral-900 px-2.5 py-2.5 w-full rounded-lg text-neutral-600 flex items-center">
                                            <span className="flex items-center gap-2.5 justify-between w-full">
                                                <span className="flex items-center gap-2.5">
                                                    <span className="icon text-2xl line-height-1 flex group-hover:text-primary-600"><iconify-icon icon="ph:star-bold" className="icon line-height-1"></iconify-icon></span>
                                                    <span className="font-semibold">Starred</span>
                                                </span>
                                                <span className="font-medium">250</span>
                                            </span>
                                        </Link>
                                    </li>
                                    <li className="mb-1.5">
                                        <Link to="/email" className="hover:bg-primary-50 dark:hover:bg-primary-800/25 group hover:text-neutral-900 px-2.5 py-2.5 w-full rounded-lg text-neutral-600 flex items-center">
                                            <span className="flex items-center gap-2.5 justify-between w-full">
                                                <span className="flex items-center gap-2.5">
                                                    <span className="icon text-2xl line-height-1 flex group-hover:text-primary-600"><iconify-icon icon="ion:paper-plane-outline" className="icon line-height-1"></iconify-icon></span>
                                                    <span className="font-semibold">Sent</span>
                                                </span>
                                                <span className="font-medium">80</span>
                                            </span>
                                        </Link>
                                    </li>
                                    <li className="mb-1.5">
                                        <Link to="/email" className="hover:bg-primary-50 dark:hover:bg-primary-800/25 group hover:text-neutral-900 px-2.5 py-2.5 w-full rounded-lg text-neutral-600 flex items-center">
                                            <span className="flex items-center gap-2.5 justify-between w-full">
                                                <span className="flex items-center gap-2.5">
                                                    <span className="icon text-2xl line-height-1 flex group-hover:text-primary-600"><iconify-icon icon="lucide:pencil" className="icon line-height-1"></iconify-icon></span>
                                                    <span className="font-semibold">Draft</span>
                                                </span>
                                                <span className="font-medium">50</span>
                                            </span>
                                        </Link>
                                    </li>
                                    <li className="mb-1.5">
                                        <Link to="/email" className="hover:bg-primary-50 dark:hover:bg-primary-800/25 group hover:text-neutral-900 px-2.5 py-2.5 w-full rounded-lg text-neutral-600 flex items-center">
                                            <span className="flex items-center gap-2.5 justify-between w-full">
                                                <span className="flex items-center gap-2.5">
                                                    <span className="icon text-2xl line-height-1 flex group-hover:text-primary-600"><iconify-icon icon="ph:warning-bold" className="icon line-height-1"></iconify-icon></span>
                                                    <span className="font-semibold">Spam</span>
                                                </span>
                                                <span className="font-medium">30</span>
                                            </span>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="/email" className="hover:bg-primary-50 dark:hover:bg-primary-800/25 group hover:text-neutral-900 px-2.5 py-2.5 w-full rounded-lg text-neutral-600 flex items-center">
                                            <span className="flex items-center gap-2.5 justify-between w-full">
                                                <span className="flex items-center gap-2.5">
                                                    <span className="icon text-2xl line-height-1 flex group-hover:text-primary-600"><iconify-icon icon="material-symbols:delete-outline" className="icon line-height-1"></iconify-icon></span>
                                                    <span className="font-semibold">Bin</span>
                                                </span>
                                                <span className="font-medium">20</span>
                                            </span>
                                        </Link>
                                    </li>
                                </ul>
                                <div className="mt-6">
                                    <h6 className="text-lg font-semibold text-neutral-600 dark:text-neutral-200 mb-4">TAGS</h6>
                                    <ul>
                                        <li className="mb-5">
                                            <span className="line-height-1 font-medium text-secondary-light text-sm flex items-center gap-2.5">
                                                <span className="w-2 h-2 bg-primary-600 rounded-full"></span>
                                                Personal
                                            </span>
                                        </li>
                                        <li className="mb-5">
                                            <span className="line-height-1 font-medium text-secondary-light text-sm flex items-center gap-2.5">
                                                <span className="w-2 h-2 bg-purple-600 rounded-full"></span>
                                                Social
                                            </span>
                                        </li>
                                        <li className="mb-5">
                                            <span className="line-height-1 font-medium text-secondary-light text-sm flex items-center gap-2.5">
                                                <span className="w-2 h-2 bg-success-600 rounded-full"></span>
                                                Promotions
                                            </span>
                                        </li>
                                        <li className="mb-5">
                                            <span className="line-height-1 font-medium text-secondary-light text-sm flex items-center gap-2.5">
                                                <span className="w-2 h-2 bg-warning-600 rounded-full"></span>
                                                Business
                                            </span>
                                        </li>
                                    </ul>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
                <div className="col-span-12 xl:col-span-8 2xl:col-span-9">
                    <div className="card h-full p-0 email-card overflow-x-auto block border-0">
                        <div className="min-w-[450px] flex flex-col justify-between h-full">
                            <div className="">
                                <div className="card-header border-b border-neutral-200 dark:border-neutral-600 bg-white dark:bg-neutral-700 py-4 px-6 flex items-center gap-3 justify-between flex-wrap">
                                    <div className="flex items-center gap-2">
                                        <button className="text-secondary-light flex me-2"><iconify-icon icon="mingcute:arrow-left-line" className="icon text-xl line-height-1"></iconify-icon></button>
                                        <h6 className="mb-0 text-lg">Kathryn Murphy</h6>
                                        <span className="bg-primary-100 dark:bg-primary-600/25 text-primary-600 dark:text-primary-400 text-sm rounded px-2">Personal</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <button className="text-secondary-light flex"><iconify-icon icon="mi:print" className="icon text-2xl line-height-1"></iconify-icon></button>
                                        <button className="text-secondary-light flex"><iconify-icon icon="mdi:star-outline" className="icon text-2xl line-height-1"></iconify-icon></button>
                                        <button className="text-secondary-light flex"><iconify-icon icon="material-symbols:delete-outline" className="icon text-2xl line-height-1"></iconify-icon></button>
                                    </div>
                                </div>
                                <div className="card-body p-0">
                                    <div className="py-4 px-6 border-b border-neutral-200 dark:border-neutral-600">
                                        <div className="flex items-start gap-3">
                                            <img src="/assets/images/user-list/user-list1.png" alt="" className="w-10 h-10 rounded-full" />
                                            <div className="">
                                                <div className="flex items-center flex-wrap gap-2">
                                                    <h6 className="mb-0 text-lg">Kathryn Murphy</h6>
                                                    <span className="text-secondary-light text-base">kathrynmurphy@gmail.com</span>
                                                </div>
                                                <div className="mt-5">
                                                    <p className="mb-4 text-neutral-600 dark:text-neutral-200">Hi William</p>
                                                    <p className="mb-4 text-neutral-600 dark:text-neutral-200">Just confirming that we transferred $63.86 to you via PayPal <a href="javascript:void(0)" className="text-primary-600 underline">(info367@gmail.com)</a> which you earned on the themewow Market since your last payout.</p>
                                                    <p className="mb-0 text-neutral-600 dark:text-neutral-200">Thank you for selling with us!</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="py-4 px-6 border-b border-neutral-200 dark:border-neutral-600">
                                        <div className="flex items-start gap-3">
                                            <img src="/assets/images/user-list/user-list2.png" alt="" className="w-10 h-10 rounded-full" />
                                            <div className="">
                                                <div className="flex items-center flex-wrap gap-2">
                                                    <h6 className="mb-0 text-lg">Subrata Sen</h6>
                                                    <span className="text-secondary-light text-base">subratasen@gmail.com</span>
                                                </div>
                                                <div className="mt-5">
                                                    <p className="mb-0 text-neutral-600 dark:text-neutral-200">Awesome, thank you so much!</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="card-footer py-4 px-6 bg-white dark:bg-neutral-700 border-t border-neutral-200 dark:border-neutral-600">
                                <form action="#">
                                    <div className="flex items-center justify-between">
                                        <textarea className="textarea-max-height bg-transparent focus:ring-0 w-full p-0 rounded-lg border-0 py-2 ps-2 resize-none scroll-sm" placeholder="Write massage"></textarea>
                                        <div className="flex items-center gap-4 ms-4">
                                            <div className="">
                                                <label htmlFor="attatchment" className="text-secondary-light text-xl">
                                                    <iconify-icon icon="octicon:link-16" className="icon line-height-1"></iconify-icon>
                                                </label>
                                                <input type="file" id="attatchment" hidden />
                                            </div>
                                            <div className="">
                                                <label htmlFor="gallery" className="text-secondary-light text-xl">
                                                    <iconify-icon icon="solar:gallery-bold" className="icon line-height-1"></iconify-icon>
                                                </label>
                                                <input type="file" id="gallery" hidden />
                                            </div>
                                            <button type="submit" className="btn bg-primary-600 hover:bg-primary-700 text-white text-sm px-3 py-3 w-full rounded-lg flex items-center justify-center gap-1 h-[44px]">
                                                <iconify-icon icon="ion:paper-plane-outline" className="icon text-lg line-height-1"></iconify-icon>
                                                Send
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ViewDetails;
