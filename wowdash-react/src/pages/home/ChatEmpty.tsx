import { Link } from 'react-router-dom';
import { Breadcrumb } from '@/components/Breadcrumb';

const ChatEmpty = () => {
  return (
    <>
      <Breadcrumb title="Chat" subTitle="Components / Chat" />

      <div className="chat-wrapper">
        <div className="chat-sidebar card">
          <div className="chat-sidebar-single active top-profile">
            <div className="img">
              <img src="/assets/images/chat/1.png" alt="image" />
            </div>
            <div className="info">
              <h6 className="text-base mb-0">Kathryn Murphy</h6>
              <p className="mb-0">Available</p>
            </div>
            <div className="action">
              <div className="btn-group">
                <button type="button" className="text-secondary-light text-xl" data-bs-toggle="dropdown" data-bs-display="static" aria-expanded="false">
                  <iconify-icon icon="bi:three-dots"></iconify-icon>
                </button>
                <ul className="dropdown-menu dropdown-menu-lg-end border">
                  <li>
                    <Link to="/chat-profile" className="dropdown-item rounded text-secondary-light hover:bg-neutral-200 text-hover-neutral-900">
                      <iconify-icon icon="fluent:person-32-regular"></iconify-icon>
                      Profile
                    </Link>
                  </li>
                  <li>
                    <Link to="/chat-profile" className="dropdown-item rounded text-secondary-light hover:bg-neutral-200 text-hover-neutral-900">
                      <iconify-icon icon="carbon:settings"></iconify-icon>
                      Settings
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="chat-search">
            <span className="icon">
              <iconify-icon icon="iconoir:search"></iconify-icon>
            </span>
            <input type="text" name="#0" autoComplete="off" placeholder="Search..." />
          </div>
          <div className="chat-all-list">
            {[2,3,4,5,6,7,8,9,10,2,3,4,5,6,7,8,9,10].map((num, idx) => {
              const names = ['Kathryn Murphy','James Michael','Russell Lucas','Caleb Bradley','Bobby Roy','Vincent Liam','Randy Mason','Albert Wayne','Elijah Willie','Kathryn Murphy','James Michael','Russell Lucas','Caleb Bradley','Bobby Roy','Vincent Liam','Randy Mason','Albert Wayne','Elijah Willie'];
              const activeClass = [0,1,4,5,6,7,8,9,10,11,14,15,16,17].includes(idx) ? ' active' : '';
              return (
                <div key={idx} className={`chat-sidebar-single${activeClass}`}>
                  <div className="img">
                    <img src={`/assets/images/chat/${num}.png`} alt="image" />
                  </div>
                  <div className="info">
                    <h6 className="text-sm mb-1">{names[idx]}</h6>
                    <p className="mb-0 text-xs">hey! there i'm...</p>
                  </div>
                  <div className="action text-end">
                    <p className="mb-0 text-neutral-400 text-xs lh-1">12:30 PM</p>
                    <span className="w-4 h-4 text-xs rounded-full bg-warning-600 text-white inline-flex items-center justify-center">8</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="chat-600 card">
          <div className="chat-sidebar-single active">
            <div className="img">
              <img src="/assets/images/chat/11.png" alt="image" />
            </div>
            <div className="info">
              <h6 className="text-base mb-0">Kathryn Murphy</h6>
              <p className="mb-0">Available</p>
            </div>
            <div className="action inline-flex items-center gap-3">
              <button type="button" className="text-xl text-neutral-600 dark:text-neutral-200">
                <iconify-icon icon="mi:call"></iconify-icon>
              </button>
              <button type="button" className="text-xl text-neutral-600 dark:text-neutral-200">
                <iconify-icon icon="fluent:video-32-regular"></iconify-icon>
              </button>
              <div className="btn-group">
                <button type="button" className="text-neutral-600 dark:text-neutral-200 text-xl" data-bs-toggle="dropdown" data-bs-display="static" aria-expanded="false">
                  <iconify-icon icon="tabler:dots-vertical"></iconify-icon>
                </button>
                <ul className="dropdown-menu dropdown-menu-lg-end border">
                  <li>
                    <button className="dropdown-item rounded text-secondary-light hover:bg-neutral-200 text-hover-neutral-900" type="button">
                      <iconify-icon icon="mdi:clear-circle-outline"></iconify-icon>
                      Clear All
                    </button>
                  </li>
                  <li>
                    <button className="dropdown-item rounded text-secondary-light hover:bg-neutral-200 text-hover-neutral-900" type="button">
                      <iconify-icon icon="ic:baseline-block"></iconify-icon>
                      Block
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="chat-empty">
            <div className="text-center">
              <img src="/assets/images/chat/empty-img.png" alt="image" />
              <h6 className="mb-1 mt-4">Empty, Message...</h6>
              <p className="mb-0 text-sm">don't worry, just take a deep breath & say "Hello"</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ChatEmpty;
