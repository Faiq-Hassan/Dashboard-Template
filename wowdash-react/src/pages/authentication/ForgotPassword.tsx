import { Link } from 'react-router-dom';

const ForgotPassword = () => {
  return (
    <>
      <section className="bg-white dark:bg-neutral-700 flex flex-wrap min-h-[100vh]">
        <div className="lg:w-1/2 lg:block hidden">
          <div className="flex items-center flex-col h-full justify-center">
            <img src="/assets/images/auth/forgot-pass-img.png" alt="" />
          </div>
        </div>
        <div className="lg:w-1/2 py-8 px-6 flex flex-col justify-center">
          <div className="lg:max-w-[464px] mx-auto w-full">
            <div>
              <h4 className="mb-3">Forgot Password</h4>
              <p className="mb-8 text-secondary-light text-lg">Enter the email address associated with your account and we will send you a link to reset your password.</p>
            </div>
            <form action="#">
              <div className="icon-field mb-6 relative">
                <span className="absolute start-4 top-1/2 -translate-y-1/2 pointer-events-none flex text-xl">
                  <iconify-icon icon="mage:email"></iconify-icon>
                </span>
                <input type="email" className="form-control h-[56px] ps-11 border-neutral-300 bg-neutral-50 dark:bg-neutral-600 rounded-xl" placeholder="Email" />
              </div>
              <button type="button" data-modal-target="popup-modal" data-modal-toggle="popup-modal" className="btn btn-primary justify-center text-sm btn-sm px-3 py-4 w-full rounded-xl"> Continue</button>

              <div className="text-center">
                <Link to="/authentication/sign-in" className="text-primary-600 font-bold mt-6 hover:underline">Back to Sign In</Link>
              </div>

              <div className="mt-10 md:mt-[60px] lg:mt-[100px] xl:mt-[120px] text-center text-sm">
                <p className="mb-0">Already have an account?  <Link to="/authentication/sign-in" className="text-primary-600 font-semibold hover:underline">Sign In</Link></p>
              </div>

            </form>
          </div>
        </div>
      </section>

      <div id="popup-modal" tabIndex={-1} className="hidden overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-1rem)] max-h-full">
        <div className="relative p-10 w-full max-w-[496px] max-h-full rounded-2xl bg-white dark:bg-neutral-700">
          <button type="button" className="absolute top-4 end-4 text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center dark:hover:bg-gray-600 dark:hover:text-white" data-modal-hide="popup-modal">
            <svg className="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 14">
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6" />
            </svg>
            <span className="sr-only">Close modal</span>
          </button>
          <div className="p-2.5 text-center">
            <div className="mb-8 inline-flex">
              <img src="/assets/images/auth/envelop-icon.png" alt="" />
            </div>
            <h6 className="mb-3">Verify your Email</h6>
            <p className="text-secondary-light text-sm mb-0">Thank you, check your email for instructions to reset your password</p>
            <button type="button" className="btn btn-primary justify-center text-sm btn-sm px-3 py-4 w-full rounded-xl mt-8">Skip</button>
            <div className="mt-8 text-sm">
              <p className="mb-0">Don't receive an email? <a href="javascript:void(0)" className="text-primary-600 font-semibold">Resend</a></p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ForgotPassword;
