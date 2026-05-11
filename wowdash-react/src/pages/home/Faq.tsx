import { Breadcrumb } from '@/components/Breadcrumb';

const Faq = () => {
  const accordionSection = (prefix: string, items: { id: number; question: string; expanded: boolean }[]) => (
    <div id={`accordion-collapse${prefix ? '-' + prefix : ''}`} data-accordion="collapse">
      {items.map((item) => (
        <div key={item.id} className="accordion-item border border-neutral-300 dark:border-neutral-600 mb-5 last:mb-0 rounded-2xl">
          <div id={`accordion-collapse${prefix ? '-' + prefix : ''}-heading-${item.id}`}>
            <button type="button" className="flex items-center justify-between w-full text-xl font-semibold text-neutral-900 p-5 bg-transparent" data-accordion-target={`#accordion-collapse${prefix ? '-' + prefix : ''}-body-${item.id}`} aria-expanded={item.expanded ? 'true' : 'false'} aria-controls={`accordion-collapse${prefix ? '-' + prefix : ''}-body-${item.id}`}>
              <span>{item.question}</span>
              <span className="w-6 h-6 flex justify-center items-center border border-primary-600 rounded-full text-primary-600 text-base"><i className="ri-add-line"></i></span>
            </button>
          </div>
          <div id={`accordion-collapse${prefix ? '-' + prefix : ''}-body-${item.id}`} className="hidden" aria-labelledby={`accordion-collapse${prefix ? '-' + prefix : ''}-heading-${item.id}`}>
            <div className="p-5 pt-0">
              <p>Yes, you can try us for free for 30 days. If you want, we'll provide you with a free, personalized 30-minute onboarding call to get you up and running as soon as possible.</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const questions = [
    { id: 1, question: 'Is there a free trial available?', expanded: true },
    { id: 2, question: 'Can I change my plan later?', expanded: false },
    { id: 3, question: 'What is your cancellation policy?', expanded: false },
    { id: 4, question: 'Can other info be added to an invoice?', expanded: false },
    { id: 5, question: 'How does billing work?', expanded: false },
    { id: 6, question: 'How do I change my account email?', expanded: false },
  ];

  return (
    <>
      <Breadcrumb title="Faq" subTitle="Faq" />

      <div className="card border-0 overflow-hidden">
        <div className="card-header p-0 border-0">
          <div className="py-10 px-10 xl:px-[60px] 2xl:px-[100px] 3xl:px-[140px] bg-gradient-to-r from-pink-600/10 to-white">
            <div className="grid grid-cols-1 xl:grid-cols-12 items-center">
              <div className="col-span-12 xl:col-span-7">
                <h4 className="mb-5">Frequently asked questions.</h4>
                <p className="mb-0 text-secondary-light max-w-[634px] text-xl">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard du text ever since the 1400s, when an unkn</p>
              </div>
              <div className="col-span-12 xl:col-span-5 hidden xl:block">
                <img src="/assets/images/faq-img.png" alt="" />
              </div>
            </div>
          </div>
        </div>
        <div className="card-body bg-white dark:bg-neutral-700 responsive-padding-40-150">
          <div className="grid grid-cols-1 xl:grid-cols-12 items-start gap-6">

            <div className="col-span-12 lg:col-span-4">
              <ul className="flex flex-wrap text-sm font-medium text-center active-text-tab nav flex-col nav-pills bg-white dark:bg-neutral-700 shadow-lg py-0 px-6 rounded-xl border" id="vertical-tab" data-tabs-toggle="#vertical-tab-content" role="tablist">
                <li role="presentation" className="border-b border-neutral-200 last:border-b-0">
                  <button className="block py-4 w-full text-xl text-start font-semibold  hover:text-primary-600" id="vertical-about-tab" data-tabs-target="#vertical-about" type="button" role="tab" aria-controls="vertical-about" aria-selected="false">About Us</button>
                </li>
                <li role="presentation" className="border-b border-neutral-200 last:border-b-0">
                  <button className="block py-4 w-full text-xl text-start font-semibold  hover:text-primary-600 hover:border-gray-300 dark:hover:text-gray-300" id="vertical-uiux-tab" data-tabs-target="#vertical-uiux" type="button" role="tab" aria-controls="vertical-uiux" aria-selected="false">UX UI Design</button>
                </li>
                <li role="presentation" className="border-b border-neutral-200 last:border-b-0">
                  <button className="block py-4 w-full text-xl text-start font-semibold  hover:text-primary-600 hover:border-gray-300 dark:hover:text-gray-300" id="vertical-development-tab" data-tabs-target="#vertical-development" type="button" role="tab" aria-controls="vertical-development" aria-selected="false">Development</button>
                </li>
                <li role="presentation" className="border-b border-neutral-200 last:border-b-0">
                  <button className="block py-4 w-full text-xl text-start font-semibold  hover:text-primary-600 hover:border-gray-300 dark:hover:text-gray-300" id="vertical-wowdash-tab" data-tabs-target="#vertical-wowdash" type="button" role="tab" aria-controls="vertical-wowdash" aria-selected="false">How to can i use WowDash?</button>
                </li>
                <li role="presentation" className="border-b border-neutral-200 last:border-b-0">
                  <button className="block py-4 w-full text-xl text-start font-semibold  hover:text-primary-600 hover:border-gray-300 dark:hover:text-gray-300" id="vertical-agency-tab" data-tabs-target="#vertical-agency" type="button" role="tab" aria-controls="vertical-agency" aria-selected="false">Can I use my agency?</button>
                </li>
              </ul>
            </div>

            <div className="col-span-12 lg:col-span-8">
              <div id="vertical-tab-content">
                <div id="vertical-about" role="tabpanel" aria-labelledby="vertical-about-tab">
                  {accordionSection('', questions)}
                </div>
                <div id="vertical-uiux" role="tabpanel" aria-labelledby="vertical-uiux-tab">
                  {accordionSection('uiux', [questions[1], questions[2], questions[0], questions[3], questions[4], questions[5]])}
                </div>
                <div id="vertical-development" role="tabpanel" aria-labelledby="vertical-development-tab">
                  {accordionSection('development', [questions[4], questions[5], questions[0], questions[1], questions[2], questions[3]])}
                </div>
                <div id="vertical-wowdash" role="tabpanel" aria-labelledby="vertical-wowdash-tab">
                  {accordionSection('wowdash', [questions[2], questions[5], questions[0], questions[1], questions[3], questions[4]])}
                </div>
                <div id="vertical-agency" role="tabpanel" aria-labelledby="vertical-agency-tab">
                  {accordionSection('agency', [questions[3], questions[0], questions[1], questions[2], questions[4], questions[5]])}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Faq;
