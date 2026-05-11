import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumb } from '@/components/Breadcrumb';

const Starred = () => {
  useEffect(() => {
    // Table Header Checkbox checked all js Start
    const selectAll = document.getElementById('selectAll') as HTMLInputElement;
    if (selectAll) {
      selectAll.addEventListener('change', function () {
        const checkboxes = document.querySelectorAll('.form-check .form-check-input') as NodeListOf<HTMLInputElement>;
        checkboxes.forEach((cb) => { cb.checked = selectAll.checked; });
        const emailItems = document.querySelectorAll('.email-item');
        emailItems.forEach((item) => {
          if (selectAll.checked) { item.classList.add('active'); } else { item.classList.remove('active'); }
        });
      });
    }

    // Active Item with js
    const formCheckInputs = document.querySelectorAll('.form-check .form-check-input') as NodeListOf<HTMLInputElement>;
    formCheckInputs.forEach((input) => {
      input.addEventListener('change', function (this: HTMLInputElement) {
        const emailItem = this.closest('.email-item');
        if (emailItem) {
          if (this.checked) { emailItem.classList.add('active'); } else { emailItem.classList.remove('active'); }
        }
      });
    });

    // Selected Checkbox count amount js
    const emailCardInputs = document.querySelectorAll('.email-card .form-check-input') as NodeListOf<HTMLInputElement>;
    emailCardInputs.forEach((input) => {
      input.addEventListener('change', function () {
        const selectedCount = document.querySelectorAll('.email-card .form-check-input:checked').length;
        const deleteBtn = document.querySelector('.delete-button');
        if (deleteBtn) {
          if (selectedCount > 0) { deleteBtn.classList.remove('hidden'); } else { deleteBtn.classList.add('hidden'); }
        }
      });
    });

    // Delete button
    const deleteBtn = document.querySelector('.delete-button');
    if (deleteBtn) {
      deleteBtn.addEventListener('click', function () {
        document.querySelectorAll('.email-item.active').forEach((item) => { item.classList.add('hidden'); });
      });
    }

    // Page Reload Js
    const reloadBtn = document.querySelector('.reload-button');
    if (reloadBtn) {
      reloadBtn.addEventListener('click', function () { history.go(0); });
    }

    // Starred Button js
    const starredBtns = document.querySelectorAll('.starred-button');
    starredBtns.forEach((btn) => {
      btn.addEventListener('click', function (this: HTMLElement) { this.classList.toggle('active'); });
    });
  }, []);

  const emailNames = ['Jerome Bell', 'Kristin Watson', 'Cody Fisher', 'Dianne Russell', 'Floyd Miles', 'Devon Lane', 'Dianne Russell', 'Annette Black', 'Bessie Cooper', 'Courtney Henry', 'Wade Warren'];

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
          <div className="card h-full p-0 border-0 email-card">
            <div className="card-header border-b border-neutral-200 dark:border-neutral-600 bg-white dark:bg-neutral-700 py-4 px-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="form-check style-check flex items-center">
                    <input className="form-check-input rounded border bg-white dark:bg-neutral-600" type="checkbox" name="checkbox" id="selectAll" />
                    <div className="">
                      <button data-dropdown-toggle="dropdownArrowDown" className="focus:ring-4 focus:outline-none focus:ring-blue-300  text-sm dark:hover:bg-blue-700 dark:focus:ring-blue-800 rounded-full w-4 h-4 flex items-center justify-center" type="button">
                        <iconify-icon icon="typcn:arrow-sorted-down" className="icon line-height-1"></iconify-icon>
                      </button>
                      <div id="dropdownArrowDown" className="sm:min-w-max z-10 hidden border border-transparent dark:border-neutral-600 bg-white divide-y divide-gray-100 rounded-lg shadow-lg w-44 dark:bg-gray-700">
                        <ul className="rounded-lg bg-white dark:bg-neutral-700 shadow p-4 text-sm text-gray-700 dark:text-gray-200">
                          <li><button type="button" className="px-4 py-2 rounded text-neutral-600 dark:text-white hover:bg-neutral-200 dark:hover:bg-neutral-600 block w-full text-start text-hover-neutral-900">All</button></li>
                          <li><button type="button" className="px-4 py-2 rounded text-neutral-600 dark:text-white hover:bg-neutral-200 dark:hover:bg-neutral-600 block w-full text-start text-hover-neutral-900">None</button></li>
                          <li><button type="button" className="px-4 py-2 rounded text-neutral-600 dark:text-white hover:bg-neutral-200 dark:hover:bg-neutral-600 block w-full text-start text-hover-neutral-900">Read</button></li>
                          <li><button type="button" className="px-4 py-2 rounded text-neutral-600 dark:text-white hover:bg-neutral-200 dark:hover:bg-neutral-600 block w-full text-start text-hover-neutral-900">Unread</button></li>
                          <li><button type="button" className="px-4 py-2 rounded text-neutral-600 dark:text-white hover:bg-neutral-200 dark:hover:bg-neutral-600 block w-full text-start text-hover-neutral-900">Starred</button></li>
                          <li><button type="button" className="px-4 py-2 rounded text-neutral-600 dark:text-white hover:bg-neutral-200 dark:hover:bg-neutral-600 block w-full text-start text-hover-neutral-900">Unstarred</button></li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <button type="button" className="delete-button hidden text-secondary-light text-xl flex">
                    <iconify-icon icon="material-symbols:delete-outline" className="icon line-height-1"></iconify-icon>
                  </button>
                  <button type="button" className="reload-button text-secondary-light text-xl flex">
                    <iconify-icon icon="tabler:reload" className="icon"></iconify-icon>
                  </button>

                  <div className="">
                    <button data-dropdown-toggle="dropdownThreeDots" className="focus:ring-4 focus:outline-none focus:ring-blue-300  text-sm dark:hover:bg-blue-700 dark:focus:ring-blue-800 rounded-full w-4 h-4 flex items-center justify-center" type="button">
                      <iconify-icon icon="entypo:dots-three-vertical" className="icon text-secondary-light"></iconify-icon>
                    </button>
                    <div id="dropdownThreeDots" className="sm:min-w-max z-10 hidden border border-transparent dark:border-neutral-600 bg-white divide-y divide-gray-100 rounded-lg shadow-lg w-44 dark:bg-gray-700">
                      <ul className="p-4 text-sm text-gray-700 dark:text-gray-200">
                        <li>
                          <button type="button" className="dropdown-item px-4 py-2 rounded text-secondary-light hover:bg-neutral-200 dark:hover:bg-neutral-600 text-hover-neutral-900 flex items-center text-start gap-2.5">
                            <iconify-icon icon="gravity-ui:envelope-open" className="icon text-lg line-height-1"></iconify-icon>
                            Mark all as read
                          </button>
                        </li>
                        <li>
                          <p className="ms-10 mt-2 text-neutral-500 mb-0">
                            Select messages to see more actions
                          </p>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <form className="navbar-search lg:block hidden">
                    <input type="text" className="bg-white dark:text-white dark:bg-neutral-700 h-10 w-auto" name="search" placeholder="Search" />
                    <iconify-icon icon="ion:search-outline" className="icon dark:text-white"></iconify-icon>
                  </form>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-secondary-light line-height-1">1-12 of 1,253</span>
                  <nav aria-label="Page navigation example">
                    <ul className="pagination flex">
                      <li className="page-item">
                        <a className="page-link flex bg-white dark:bg-neutral-700 border text-secondary-light text-xl" href="javascript:void(0)"><iconify-icon icon="iconamoon:arrow-left-2" className="icon"></iconify-icon> </a>
                      </li>
                      <li className="page-item">
                        <a className="page-link flex bg-white dark:bg-neutral-700 border text-secondary-light text-xl" href="javascript:void(0)"><iconify-icon icon="iconamoon:arrow-right-2" className="icon"></iconify-icon> </a>
                      </li>
                    </ul>
                  </nav>
                </div>
              </div>
            </div>
            <div className="card-body p-0">
              <ul className="overflow-x-auto">
                {emailNames.map((name, idx) => (
                  <li key={idx} className="email-item px-6 py-4 flex gap-4 items-center border-b last:border-0 border-neutral-200 dark:border-neutral-600 cursor-pointer hover:bg-neutral-200 dark:hover:bg-neutral-600 min-w-max">
                    <div className="form-check style-check flex items-center">
                      <input className="form-check-input rounded border border-neutral-400 bg-white dark:bg-neutral-600" type="checkbox" name="checkbox" />
                    </div>
                    <button type="button" className="starred-button icon text-xl text-secondary-light line-height-1 flex">
                      <i className="ri-star-fill text-warning-600"></i>
                    </button>
                    <Link to="/veiw-details" className="text-neutral-600 dark:text-neutral-200 font-medium text-base text-line-1 w-[190px]">{name}</Link>
                    <Link to="/veiw-details" className="text-neutral-600 dark:text-neutral-200 font-medium mb-0 line-clamp-1 max-w-[740px]">Aliquam pulvinar vestibulum blandit. Donec sed nisl libero. Fusce dignissim luctus sem eu dapibus. Aliquam pulvinar vestibulum blandit. Donec sed nisl libero. Fusce dignissim luctus sem eu dapibus</Link>
                    <span className="text-neutral-600 dark:text-neutral-200 font-medium min-w-max-content ms-auto">6:07 AM</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Starred;
