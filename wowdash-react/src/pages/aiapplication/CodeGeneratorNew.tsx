import { Breadcrumb } from '@/components/Breadcrumb';
import { Link } from 'react-router-dom';

const CodeGeneratorNew = () => {
    return (
        <>
            <Breadcrumb title="Code Generator" subTitle="Code Generator" />

            <div className="row gy-4 flex-wrap-reverse">
                <div className="col-xxl-3 col-lg-4">
                    <div className="card h-full p-0">
                        <div className="card-body p-0">
                            <div className="p-6">
                                <Link to="/aiapplication/code-generatornew" className="btn btn-primary text-sm btn-sm px-3 py-3 w-full rounded-lg flex items-center justify-center gap-2">
                                    <i className="ri-messenger-line"></i>
                                    New Page
                                </Link>
                            </div>
                            <ul className="ai-chat-list scroll-sm pe-6 ps-1.5 pb-6">
                                <li className="mb-4 mt-0"><span className="text-primary-600 text-sm font-semibold">Today</span></li>
                                <li className="mb-4">
                                    <Link to="/aiapplication/code-generator" className="text-line-1 text-secondary-light text-hover-primary-600">Please create a 5 Column table with HTML Css and js </Link>
                                </li>
                                <li className="mb-4">
                                    <Link to="/aiapplication/code-generator" className="text-line-1 text-secondary-light text-hover-primary-600">Calorie-dense foods: Needs, healthy</Link>
                                </li>
                                <li className="mb-4">
                                    <Link to="/aiapplication/code-generator" className="text-line-1 text-secondary-light text-hover-primary-600">Calorie-dense foods: Needs, healthy</Link>
                                </li>
                                <li className="mb-4">
                                    <Link to="/aiapplication/code-generator" className="text-line-1 text-secondary-light text-hover-primary-600">Calorie-dense foods: Needs, healthy</Link>
                                </li>

                                <li className="mb-4 mt-6"><span className="text-primary-600 text-sm font-semibold">Yesterday</span></li>
                                <li className="mb-4">
                                    <Link to="/aiapplication/code-generator" className="text-line-1 text-secondary-light text-hover-primary-600">Online School Education Learning</Link>
                                </li>
                                <li className="mb-4">
                                    <Link to="/aiapplication/code-generator" className="text-line-1 text-secondary-light text-hover-primary-600">Calorie-dense foods: Needs, healthy</Link>
                                </li>
                                <li className="mb-4">
                                    <Link to="/aiapplication/code-generator" className="text-line-1 text-secondary-light text-hover-primary-600">Calorie-dense foods: Needs, healthy</Link>
                                </li>
                                <li className="mb-4">
                                    <Link to="/aiapplication/code-generator" className="text-line-1 text-secondary-light text-hover-primary-600">Calorie-dense foods: Needs, healthy</Link>
                                </li>

                                <li className="mb-4 mt-6"><span className="text-primary-600 text-sm font-semibold">17/06/2025</span></li>
                                <li className="mb-4">
                                    <Link to="/aiapplication/code-generator" className="text-line-1 text-secondary-light text-hover-primary-600">Online School Education Learning</Link>
                                </li>
                                <li className="mb-4">
                                    <Link to="/aiapplication/code-generator" className="text-line-1 text-secondary-light text-hover-primary-600">Calorie-dense foods: Needs, healthy</Link>
                                </li>
                                <li className="mb-4">
                                    <Link to="/aiapplication/code-generator" className="text-line-1 text-secondary-light text-hover-primary-600">Calorie-dense foods: Needs, healthy</Link>
                                </li>
                                <li className="mb-4">
                                    <Link to="/aiapplication/code-generator" className="text-line-1 text-secondary-light text-hover-primary-600">Calorie-dense foods: Needs, healthy</Link>
                                </li>

                                <li className="mb-4 mt-6"><span className="text-primary-600 text-sm font-semibold">15/06/2025</span></li>
                                <li className="mb-0">
                                    <Link to="/aiapplication/text-generator" className="text-line-1 text-secondary-light text-hover-primary-600">Calorie-dense foods: Needs, healthy</Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="col-xxl-9 col-lg-8">
                    <div className="chat-600 card overflow-hidden">
                        <div className="chat-sidebar-single gap-2 justify-between cursor-default flex-nowrap">
                            <div className="flex items-center gap-4">
                                <Link to="/aiapplication/code-generatornew" className="text-neutral-600 dark:text-neutral-200 text-2xl line-height-1"><i className="ri-arrow-left-line"></i></Link>
                                <h6 className="text-lg mb-0 text-line-1">Please create a 5 Column table with HTML Css and js</h6>
                            </div>

                            <div className="flex items-center gap-4 shrink-0">
                                <button type="button" className="text-secondary-light text-xl line-height-1 text-hover-primary-600"><i className="ri-edit-2-line"></i></button>
                                <button type="button" className="text-secondary-light text-xl line-height-1 text-hover-primary-600"><i className="ri-delete-bin-6-line"></i></button>
                            </div>
                        </div>{/* chat-sidebar-single end */}
                        <div className="chat-message-list max-h-[612px] min-h-[612px] relative">
                            <div className="flex items-center justify-center flex-col h-full absolute top-1/2 start-1/2 translate-middle">
                                <img src="/assets/images/chatgpt/empty-message-icon2.png" alt="" />
                                <span className="text-secondary-light text-base mt-4">Type New Message </span>
                            </div>
                        </div>
                        <form className="chat-message-box">
                            <input type="text" name="chatMessage" placeholder="Message wowdash..." />
                            <button type="submit" className="w-[44px] h-[44px] flex justify-center items-center rounded-lg bg-primary-600 text-white bg-hover-primary-700 text-xl">
                                <iconify-icon icon="f7:paperplane"></iconify-icon>
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
};

export default CodeGeneratorNew;
