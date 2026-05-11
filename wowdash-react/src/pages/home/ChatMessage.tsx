import { Breadcrumb } from '@/components/Breadcrumb';

const ChatMessage = () => {
  const contacts = [
    { img: '2.png', name: 'Kathryn Murphy', active: true },
    { img: '3.png', name: 'James Michael', active: true },
    { img: '4.png', name: 'Russell Lucas', active: false },
    { img: '5.png', name: 'Caleb Bradley', active: false },
    { img: '6.png', name: 'Bobby Roy', active: true },
    { img: '7.png', name: 'Vincent Liam', active: true },
    { img: '8.png', name: 'Randy Mason', active: true },
    { img: '9.png', name: 'Albert Wayne', active: true },
    { img: '10.png', name: 'Elijah Willie', active: true },
    { img: '2.png', name: 'Kathryn Murphy', active: true },
    { img: '3.png', name: 'James Michael', active: true },
    { img: '4.png', name: 'Russell Lucas', active: false },
    { img: '5.png', name: 'Caleb Bradley', active: false },
    { img: '6.png', name: 'Bobby Roy', active: true },
    { img: '7.png', name: 'Vincent Liam', active: true },
    { img: '8.png', name: 'Randy Mason', active: true },
    { img: '9.png', name: 'Albert Wayne', active: true },
    { img: '10.png', name: 'Elijah Willie', active: true },
  ];

  return (
    <>
      <Breadcrumb title="Chat" subTitle="Chat" />

      <div className="chat-wrapper grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="card border-0 overflow-hidden col-span-12 md:col-span-4 xl:col-span-3">

          <div className="flex items-center justify-between gap-2 px-5 pt-5 pb-4">
            <div className="flex items-center gap-4">
              <div className="">
                <img src="/assets/images/chat/1.png" alt="image" />
              </div>
              <div className="">
                <h6 className="text-base mb-0">Kathryn Murphy</h6>
                <p className="mb-0">Available</p>
              </div>
            </div>
            <div className="dropdown">
              <button data-dropdown-toggle="dropdown1" className="text-neutral-800 dark:text-white" type="button">
                <i className="ri-more-2-fill"></i>
              </button>
              <div id="dropdown1" className="z-10 hidden bg-white divide-y divide-gray-100 rounded-lg shadow-lg border border-neutral-100 dark:border-neutral-600 w-44 dark:bg-gray-700">
                <ul className="p-2 text-sm text-gray-700 dark:text-gray-200">
                  <li>
                    <button type="submit" className="w-full text-start px-4 py-2.5 hover:bg-gray-100 dark:hover:bg-gray-600 rounded dark:hover:text-white flex items-center gap-2">
                      <i className="text-base flex ri-user-line"></i>
                      Profile
                    </button>
                  </li>
                  <li>
                    <button type="button" className="w-full text-start px-4 py-2.5 hover:bg-gray-100 dark:hover:bg-gray-600 rounded dark:hover:text-white flex items-center gap-2">
                      <i className="text-base flex ri-settings-4-line"></i>
                      Setting
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="chat-search w-full relative">
            <span className="icon absolute start-5 top-1/2 -translate-y-1/2 text-xl flex">
              <iconify-icon icon="iconoir:search"></iconify-icon>
            </span>
            <input type="text" className="border-0 border-t border-b border-neutral-200 dark:border-neutral-600 bg-white dark:bg-neutral-700 w-full focus:outline-none focus:ring-0 ps-12 pe-6" autoComplete="off" placeholder="Search..." />
          </div>
          <div className="chat-all-list flex flex-col gap-1.5 mt-3 max-h-[580px] overflow-y-auto">
            {contacts.map((contact, idx) => (
              <a key={idx} href="javascript:void(0)" className={`flex items-center justify-between gap-2 cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-600 px-6 py-2.5${contact.active ? ' active' : ''}`}>
                <div className="flex items-center gap-2">
                  <div className="img">
                    <img src={`/assets/images/chat/${contact.img}`} alt="image" />
                  </div>
                  <div className="info">
                    <h6 className="text-sm mb-1 line-clamp-1">{contact.name}</h6>
                    <p className="mb-0 text-xs line-clamp-1">hey! there i'm...</p>
                  </div>
                </div>
                <div className="shrink-0 text-end">
                  <p className="mb-0 text-neutral-400 text-xs lh-1">12:30 PM</p>
                  <span className="w-4 h-4 text-xs rounded-full bg-warning-600 text-white inline-flex items-center justify-center">8</span>
                </div>
              </a>
            ))}
          </div>
        </div>
        <div className=" col-span-12 md:col-span-8 xl:col-span-9">
          <div className="card border-0 overflow-hidden flex flex-col">
            <div className="flex items-center justify-between gap-2  px-6 py-2.5 active border-b border-neutral-200 dark:border-neutral-600">
              <div className="flex items-center gap-2">
                <div className="img">
                  <img src="/assets/images/chat/11.png" alt="image" />
                </div>
                <div className="info">
                  <h6 className="text-base mb-0">Kathryn Murphy</h6>
                  <p className="mb-0">Available</p>
                </div>
              </div>
              <div className="action inline-flex items-center gap-3">
                <button type="button" className="text-xl text-neutral-600 dark:text-neutral-200">
                  <iconify-icon icon="mi:call"></iconify-icon>
                </button>
                <button type="button" className="text-xl text-neutral-600 dark:text-neutral-200">
                  <iconify-icon icon="fluent:video-32-regular"></iconify-icon>
                </button>
                <div className="dropdown">
                  <button data-dropdown-toggle="dropdown2" className="text-neutral-800 dark:text-white text-xl" type="button">
                    <i className="ri-more-2-fill"></i>
                  </button>
                  <div id="dropdown2" className="z-10 hidden bg-white divide-y divide-gray-100 rounded-lg shadow-lg border border-neutral-100 dark:border-neutral-600 w-44 dark:bg-gray-700">
                    <ul className="p-2 text-sm text-gray-700 dark:text-gray-200">
                      <li>
                        <button type="submit" className="w-full text-start px-4 py-2.5 hover:bg-gray-100 dark:hover:bg-gray-600 rounded dark:hover:text-white flex items-center gap-2">
                          <i className="ri-close-circle-line"></i>
                          All Clear
                        </button>
                      </li>
                      <li>
                        <button type="button" className="w-full text-start px-4 py-2.5 hover:bg-gray-100 dark:hover:bg-gray-600 rounded dark:hover:text-white flex items-center gap-2">
                          <iconify-icon icon="ic:baseline-block"></iconify-icon>
                          Block
                        </button>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div className="chat-message-list max-h-[568px] overflow-y-auto flex flex-col p-6 gap-6">
              <div className="max-w-[700px] text-neutral-900 flex items-end gap-3">
                <img src="/assets/images/chat/11.png" alt="image" className="avatar-lg object-fit-cover rounded-full" />
                <div className="bg-neutral-50 dark:bg-dark-3 rounded-2xl rounded-es-none p-5">
                  <p className="mb-3">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters.</p>
                  <p className="chat-time mb-0 text-xs text-end text-neutral-500">
                    <span>6.30 pm</span>
                  </p>
                </div>
              </div>
              <div className="max-w-[700px] ms-auto text-white">
                <div className="bg-primary-600 rounded-2xl rounded-ee-none p-5">
                  <p className="mb-3">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters.</p>
                  <p className="chat-time mb-0 text-xs">
                    <span>6.30 pm</span>
                  </p>
                </div>
              </div>
              <div className="max-w-[700px] text-neutral-900 flex items-end gap-3">
                <img src="/assets/images/chat/11.png" alt="image" className="avatar-lg object-fit-cover rounded-full" />
                <div className="bg-neutral-50 dark:bg-dark-3 rounded-2xl rounded-es-none p-5">
                  <p className="mb-3">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters.</p>
                  <p className="chat-time mb-0 text-xs text-end text-neutral-500">
                    <span>6.30 pm</span>
                  </p>
                </div>
              </div>
              <div className="max-w-[700px] ms-auto text-white">
                <div className="bg-primary-600 rounded-2xl rounded-ee-none p-5">
                  <p className="mb-3">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters.</p>
                  <p className="chat-time mb-0 text-xs">
                    <span>6.30 pm</span>
                  </p>
                </div>
              </div>
            </div>
            <form className="chat-message-box flex items-center justify-between py-4 border-t border-neutral-200 dark:border-neutral-600 mt-auto">
              <input type="text" className="border-0 grow bg-white dark:bg-transparent focus:border-0 focus:outline-none focus:ring-0" autoComplete="off" name="chatMessage" placeholder="Write message" />
              <div className="chat-message-box-action flex items-center gap-4">
                <button type="button" className="text-xl flex">
                  <iconify-icon icon="ph:link"></iconify-icon>
                </button>
                <button type="button" className="text-xl flex">
                  <iconify-icon icon="solar:gallery-linear"></iconify-icon>
                </button>
                <button type="submit" className="btn btn-sm btn-primary-600 rounded-lg inline-flex items-center gap-1">
                  Send
                  <iconify-icon icon="f7:paperplane"></iconify-icon>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default ChatMessage;
