import { useEffect } from 'react';
import { Breadcrumb } from '@/components/Breadcrumb';

const Language = () => {
    useEffect(() => {
        const $ = (window as any).jQuery || (window as any).$;
        if (!$) return;

        // Remove Tr when click on delete button js
        $(".remove-item-button").on("click", function (this: any) {
            $(this).closest("tr").addClass("hidden");
        });
    }, []);

    return (
        <>
            <Breadcrumb title="Languages" subTitle="Settings - Languages" />

            <div className="grid grid-cols-12">
                <div className="col-span-12">
                    <div className="card h-full p-0 rounded-xl border-0">
                        <div className="card-header border-b border-neutral-200 dark:border-neutral-600 bg-white dark:bg-neutral-700 py-4 px-6 flex items-center flex-wrap gap-3 justify-between">
                            <div className="flex items-center flex-wrap gap-3">
                                <span className="text-base font-medium text-secondary-light mb-0">Show</span>
                                <select className="form-select form-select-sm w-auto dark:bg-neutral-600 dark:text-white border-neutral-200 dark:border-neutral-500 rounded-lg">
                                    <option>1</option>
                                    <option>2</option>
                                    <option>3</option>
                                    <option>4</option>
                                    <option>5</option>
                                    <option>6</option>
                                    <option>7</option>
                                    <option>8</option>
                                    <option>9</option>
                                    <option>10</option>
                                </select>
                                <form className="navbar-search">
                                    <input type="text" className="bg-white dark:bg-neutral-700 h-10 w-auto" name="search" placeholder="Search" />
                                    <iconify-icon icon="ion:search-outline" className="icon"></iconify-icon>
                                </form>
                            </div>

                            <button type="button" className="btn btn-primary text-sm btn-sm px-3 py-3 rounded-lg flex items-center gap-2" data-modal-target="add-language-modal" data-modal-toggle="add-language-modal">
                                <iconify-icon icon="ic:baseline-plus" className="icon text-xl line-height-1"></iconify-icon>
                                Add Languages
                            </button>
                        </div>
                        <div className="card-body p-6">
                            <div className="table-responsive scroll-sm">
                                <table className="table bordered-table sm-table mb-0">
                                    <thead>
                                        <tr>
                                            <th scope="col"> S.L</th>
                                            <th scope="col" className="text-center">Name</th>
                                            <th scope="col" className="text-center">Status</th>
                                            <th scope="col" className="text-center">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>01</td>
                                            <td className="text-center">English(Default)</td>
                                            <td>
                                                <label className="inline-flex items-center mb-5 cursor-pointer">
                                                    <input type="checkbox" value="" className="sr-only peer" defaultChecked />
                                                    <span className="relative w-9 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-neutral-500 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-gray-600 peer-checked:bg-primary-600"></span>
                                                </label>
                                            </td>
                                            <td className="text-center">
                                                <div className="flex items-center gap-3 justify-center">
                                                    <button type="button" className="bg-success-100 dark:bg-success-600/25 text-success-600 dark:text-success-400 bg-hover-success-200 font-medium w-10 h-10 flex justify-center items-center rounded-full" data-modal-target="edit-language-modal" data-modal-toggle="edit-language-modal">
                                                        <iconify-icon icon="lucide:edit" className="menu-icon"></iconify-icon>
                                                    </button>
                                                    <button type="button" className="remove-item-button bg-danger-100 bg-hover-danger-200 text-danger-600 font-medium w-10 h-10 flex justify-center items-center rounded-full">
                                                        <iconify-icon icon="fluent:delete-24-regular" className="menu-icon"></iconify-icon>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                        {[
                                            { sl: '02', name: 'Bangla' },
                                            { sl: '03', name: 'Bangla' },
                                            { sl: '04', name: 'Bangla' },
                                            { sl: '05', name: 'German' },
                                            { sl: '06', name: 'German' },
                                            { sl: '07', name: 'German' },
                                            { sl: '08', name: 'Hindi' },
                                            { sl: '09', name: 'Hindi' },
                                        ].map((item) => (
                                            <tr key={item.sl}>
                                                <td>{item.sl}</td>
                                                <td className="text-center">{item.name}</td>
                                                <td>
                                                    <label className="inline-flex items-center mb-5 cursor-pointer">
                                                        <input type="checkbox" value="" className="sr-only peer" />
                                                        <span className="relative w-9 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-neutral-500 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-gray-600 peer-checked:bg-primary-600"></span>
                                                    </label>
                                                </td>
                                                <td className="text-center">
                                                    <div className="flex items-center gap-3 justify-center">
                                                        <button type="button" className="bg-success-100 dark:bg-success-600/25 text-success-600 dark:text-success-400 bg-hover-success-200 font-medium w-10 h-10 flex justify-center items-center rounded-full" data-modal-target="edit-language-modal" data-modal-toggle="edit-language-modal">
                                                            <iconify-icon icon="lucide:edit" className="menu-icon"></iconify-icon>
                                                        </button>
                                                        <button type="button" className="remove-item-button bg-danger-100 bg-hover-danger-200 text-danger-600 font-medium w-10 h-10 flex justify-center items-center rounded-full">
                                                            <iconify-icon icon="fluent:delete-24-regular" className="menu-icon"></iconify-icon>
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            <div className="flex items-center justify-between flex-wrap gap-2 mt-6">
                                <span>Showing 1 to 10 of 12 entries</span>
                                <ul className="pagination flex flex-wrap items-center gap-2 justify-center">
                                    <li className="page-item">
                                        <a className="page-link bg-neutral-300 dark:bg-neutral-600 text-secondary-light font-semibold rounded-lg border-0 flex items-center justify-center h-8 w-8 text-base" href="javascript:void(0)"><iconify-icon icon="ep:d-arrow-left" className=""></iconify-icon></a>
                                    </li>
                                    <li className="page-item">
                                        <a className="page-link text-secondary-light font-semibold rounded-lg border-0 flex items-center justify-center h-8 w-8 text-base bg-primary-600 text-white" href="javascript:void(0)">1</a>
                                    </li>
                                    <li className="page-item">
                                        <a className="page-link bg-neutral-300 dark:bg-neutral-600 text-secondary-light font-semibold rounded-lg border-0 flex items-center justify-center h-8 w-8" href="javascript:void(0)">2</a>
                                    </li>
                                    <li className="page-item">
                                        <a className="page-link bg-neutral-300 dark:bg-neutral-600 text-secondary-light font-semibold rounded-lg border-0 flex items-center justify-center h-8 w-8 text-base" href="javascript:void(0)">3</a>
                                    </li>
                                    <li className="page-item">
                                        <a className="page-link bg-neutral-300 dark:bg-neutral-600 text-secondary-light font-semibold rounded-lg border-0 flex items-center justify-center h-8 w-8 text-base" href="javascript:void(0)">4</a>
                                    </li>
                                    <li className="page-item">
                                        <a className="page-link bg-neutral-300 dark:bg-neutral-600 text-secondary-light font-semibold rounded-lg border-0 flex items-center justify-center h-8 w-8 text-base" href="javascript:void(0)">5</a>
                                    </li>
                                    <li className="page-item">
                                        <a className="page-link bg-neutral-300 dark:bg-neutral-600 text-secondary-light font-semibold rounded-lg border-0 flex items-center justify-center h-8 w-8 text-base" href="javascript:void(0)"> <iconify-icon icon="ep:d-arrow-right" className=""></iconify-icon> </a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Add Language Modal */}
            <div id="add-language-modal" tabIndex={-1} aria-hidden="true" className="hidden overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-1rem)] max-h-full">
                <div className="relative p-4 w-full max-w-2xl max-h-full">
                    {/* Modal content */}
                    <div className="relative bg-white rounded-lg shadow dark:bg-gray-700">
                        {/* Modal header */}
                        <div className="flex items-center justify-between p-4 md:p-5 border-b rounded-t dark:border-gray-600">
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                                Add New Language
                            </h3>
                            <button type="button" className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center dark:hover:bg-gray-600 dark:hover:text-white" data-modal-hide="add-language-modal">
                                <svg className="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 14">
                                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6" />
                                </svg>
                                <span className="sr-only">Close modal</span>
                            </button>
                        </div>
                        {/* Modal body */}
                        <div className="p-4 md:p-5 space-y-4">
                            <form action="#">
                                <div className="grid grid-cols-12 gap-5">
                                    <div className="sm:col-span-6">
                                        <label htmlFor="name" className="text-sm font-semibold mb-2 block text-neutral-900 dark:text-white">language Name </label>
                                        <input type="text" className="form-control rounded-lg" id="name" placeholder="Enter Name" />
                                    </div>
                                    <div className="sm:col-span-6">
                                        <label htmlFor="country" className="text-sm font-semibold mb-2 block text-neutral-900 dark:text-white">Status </label>
                                        <select className="form-control rounded-lg form-select" id="country" defaultValue="">
                                            <option value="" disabled>Select One</option>
                                            <option>ON</option>
                                            <option>OFF</option>
                                        </select>
                                    </div>
                                    <div className="col-span-12 flex items-center justify-center gap-3 mt-3">
                                        <button type="reset" className="border border-danger-600 bg-hover-danger-200 text-danger-600 text-base px-[50px] py-[11px] rounded-lg">
                                            Reset
                                        </button>
                                        <button type="submit" className="btn btn-primary border border-primary-600 text-base px-[50px] py-3 rounded-lg">
                                            Save Change
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            {/* Edit Language Modal */}
            <div id="edit-language-modal" tabIndex={-1} aria-hidden="true" className="hidden overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-1rem)] max-h-full">
                <div className="relative p-4 w-full max-w-2xl max-h-full">
                    {/* Modal content */}
                    <div className="relative bg-white rounded-lg shadow dark:bg-gray-700">
                        {/* Modal header */}
                        <div className="flex items-center justify-between p-4 md:p-5 border-b rounded-t dark:border-gray-600">
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                                Edit Language
                            </h3>
                            <button type="button" className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center dark:hover:bg-gray-600 dark:hover:text-white" data-modal-hide="edit-language-modal">
                                <svg className="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 14">
                                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6" />
                                </svg>
                                <span className="sr-only">Close modal</span>
                            </button>
                        </div>
                        {/* Modal body */}
                        <div className="p-4 md:p-5 space-y-4">
                            <form action="#">
                                <div className="grid grid-cols-12">
                                    <div className="sm:col-span-6">
                                        <label htmlFor="editname" className="text-sm font-semibold mb-2 block text-neutral-900 dark:text-white">language Name </label>
                                        <input type="text" className="form-control rounded-lg" id="editname" placeholder="Enter Name" />
                                    </div>
                                    <div className="sm:col-span-6">
                                        <label htmlFor="editcountry" className="text-sm font-semibold mb-2 block text-neutral-900 dark:text-white">Status </label>
                                        <select className="form-control rounded-lg form-select" id="editcountry" defaultValue="">
                                            <option value="" disabled>Select One</option>
                                            <option>ON</option>
                                            <option>OFF</option>
                                        </select>
                                    </div>
                                    <div className="col-span-12 flex items-center justify-center gap-3 mt-6">
                                        <button type="reset" className="border border-danger-600 bg-hover-danger-200 text-danger-600 text-base px-[50px] py-[11px] rounded-lg">
                                            Cancel
                                        </button>
                                        <button type="submit" className="btn btn-primary border border-primary-600 text-base px-[50px] py-3 rounded-lg">
                                            Update
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Language;
