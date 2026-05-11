import { useEffect } from 'react';
import { Breadcrumb } from '@/components/Breadcrumb';

const Colors = () => {
    useEffect(() => {
        const colorBoxes = document.querySelectorAll('.color-box');
        colorBoxes.forEach((box) => {
            box.addEventListener('click', function (this: HTMLElement) {
                const clipboardEl = this.querySelector('[data-clipboard-text]');
                if (!clipboardEl) return;
                const clipboardText = clipboardEl.getAttribute('data-clipboard-text');
                if (!clipboardText) return;

                const tempInput = document.createElement('input');
                document.body.appendChild(tempInput);
                tempInput.value = clipboardText;
                tempInput.select();
                document.execCommand('copy');
                tempInput.remove();

                const existing = this.querySelector('.copied-message');
                if (existing) existing.remove();

                const badge = document.createElement('span');
                badge.className = 'copied-message text-xs badge bg-success-main py-8 px-12 fw-normal rounded-pill position-absolute start-50 translate-middle-x top-0 mt-24';
                badge.textContent = '    Copied! ';
                this.appendChild(badge);

                setTimeout(() => {
                    badge.remove();
                }, 1500);
            });
        });
    }, []);

    return (
        <>
            <Breadcrumb title="Colors" subTitle="Components / Colors" />
            <div className="row gy-4">
                <div className="col-12">
                    <div className="card border-0">
                        <div className="card-body p-6">
                            {/* Shade Start */}
                            <div className="mb-8">
                                <h6 className="text-base mb-6">Shades</h6>
                                <div className="flex flex-wrap">
                                    <div className="color-box h-[190px] cursor-pointer max-w-[150px] w-full bg-white dark:bg-neutral-700 relative p-7 grow border border-neutral-200 dark:border-neutral-600">
                                        <div className="absolute start-1/2 -translate-x-1/2 bottom-0 text-center mb-7">
                                            <span className="font-medium text-lg text-neutral-600 dark:text-white block">100</span>
                                            <span className="font-medium text-base text-neutral-600 dark:text-white block" data-clipboard-text="bg-white dark:bg-neutral-700">#FFFFFF</span>
                                        </div>
                                    </div>
                                    <div className="color-box h-[190px] cursor-pointer max-w-[150px] w-full bg-neutral-900 relative p-7 grow">
                                        <div className="absolute start-1/2 -translate-x-1/2 bottom-0 text-center mb-7">
                                            <span className="font-medium text-lg text-white dark:text-white block">100</span>
                                            <span className="font-medium text-base text-white dark:text-white block" data-clipboard-text="bg-neutral-900">#111827</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* Shade End */}
                            {/* Neutral Start */}
                            <div className="mb-8">
                                <h6 className="text-base mb-6">Neutral Color</h6>
                                <div className="flex flex-wrap">
                                    <div className="color-box h-[190px] cursor-pointer min-w-[120px] bg-neutral-50 relative p-7 grow">
                                        <div className="absolute start-1/2 -translate-x-1/2 bottom-0 text-center mb-7">
                                            <span className="font-medium text-lg text-neutral-600 dark:text-neutral-600 block">50</span>
                                            <span className="font-medium text-base text-neutral-600 dark:text-neutral-600 block" data-clipboard-text="bg-neutral-50 dark:bg-neutral-600">#FAFAFA</span>
                                        </div>
                                    </div>
                                    <div className="color-box h-[190px] cursor-pointer min-w-[120px] bg-neutral-100 relative p-7 grow">
                                        <div className="absolute start-1/2 -translate-x-1/2 bottom-0 text-center mb-7">
                                            <span className="font-medium text-lg text-neutral-600 dark:text-neutral-600 block">100</span>
                                            <span className="font-medium text-base text-neutral-600 dark:text-neutral-600 block" data-clipboard-text="bg-neutral-100">#F5F5F5</span>
                                        </div>
                                    </div>
                                    <div className="color-box h-[190px] cursor-pointer min-w-[120px] bg-neutral-200 relative p-7 grow">
                                        <div className="absolute start-1/2 -translate-x-1/2 bottom-0 text-center mb-7">
                                            <span className="font-medium text-lg text-neutral-600 dark:text-neutral-600 block">200</span>
                                            <span className="font-medium text-base text-neutral-600 dark:text-neutral-600 block" data-clipboard-text="bg-neutral-200">#E5E5E5</span>
                                        </div>
                                    </div>
                                    <div className="color-box h-[190px] cursor-pointer min-w-[120px] bg-neutral-300 relative p-7 grow">
                                        <div className="absolute start-1/2 -translate-x-1/2 bottom-0 text-center mb-7">
                                            <span className="font-medium text-lg text-neutral-600 dark:text-neutral-600 block">300</span>
                                            <span className="font-medium text-base text-neutral-600 dark:text-neutral-600 block" data-clipboard-text="bg-neutral-300">#D4D4D4</span>
                                        </div>
                                    </div>
                                    <div className="color-box h-[190px] cursor-pointer min-w-[120px] bg-neutral-400 relative p-7 grow">
                                        <div className="absolute start-1/2 -translate-x-1/2 bottom-0 text-center mb-7">
                                            <span className="font-medium text-lg text-neutral-600 dark:text-neutral-600 d-bloc">400</span>
                                            <span className="font-medium text-base text-neutral-600 dark:text-neutral-600 block" data-clipboard-text="bg-neutral-400">#A3A3A3</span>
                                        </div>
                                    </div>
                                    <div className="color-box h-[190px] cursor-pointer min-w-[120px] bg-neutral-500 relative p-7 grow">
                                        <div className="absolute start-1/2 -translate-x-1/2 bottom-0 text-center mb-7">
                                            <span className="font-medium text-lg text-white dark:text-white block">500</span>
                                            <span className="font-medium text-base text-white dark:text-white block" data-clipboard-text="bg-neutral-400">#737373</span>
                                        </div>
                                    </div>
                                    <div className="color-box h-[190px] cursor-pointer min-w-[120px] bg-neutral-600 relative p-7 grow">
                                        <div className="absolute start-1/2 -translate-x-1/2 bottom-0 text-center mb-7">
                                            <span className="font-medium text-lg text-white dark:text-white block">600</span>
                                            <span className="font-medium text-base text-white dark:text-white block" data-clipboard-text="bg-neutral-600">#525252</span>
                                        </div>
                                    </div>
                                    <div className="color-box h-[190px] cursor-pointer min-w-[120px] bg-neutral-700 relative p-7 grow">
                                        <div className="absolute start-1/2 -translate-x-1/2 bottom-0 text-center mb-7">
                                            <span className="font-medium text-lg text-white dark:text-white block">700</span>
                                            <span className="font-medium text-base text-white dark:text-white block" data-clipboard-text="bg-neutral-700">#404040</span>
                                        </div>
                                    </div>
                                    <div className="color-box h-[190px] cursor-pointer min-w-[120px] bg-neutral-800 relative p-7 grow">
                                        <div className="absolute start-1/2 -translate-x-1/2 bottom-0 text-center mb-7">
                                            <span className="font-medium text-lg text-white dark:text-white block">800</span>
                                            <span className="font-medium text-base text-white dark:text-white block" data-clipboard-text="bg-neutral-800">#262626</span>
                                        </div>
                                    </div>
                                    <div className="color-box h-[190px] cursor-pointer min-w-[120px] bg-neutral-900 relative p-7 grow">
                                        <div className="absolute start-1/2 -translate-x-1/2 bottom-0 text-center mb-7">
                                            <span className="font-medium text-lg text-white dark:text-white block">900</span>
                                            <span className="font-medium text-base text-white dark:text-white block" data-clipboard-text="bg-neutral-900">#171717</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* Neutral End */}
                            {/* Primary Start */}
                            <div className="mb-8">
                                <h6 className="text-base mb-6">Primary Color</h6>
                                <div className="flex flex-wrap">
                                    {[
                                        { shade: '50', bg: 'bg-primary-50', textColor: 'text-neutral-600 dark:text-neutral-600', clip: 'bg-primary-50 dark:bg-primary-600', hex: '#FAFAFA' },
                                        { shade: '100', bg: 'bg-primary-100', textColor: 'text-neutral-600 dark:text-neutral-600', clip: 'bg-primary-100', hex: '#F5F5F5' },
                                        { shade: '200', bg: 'bg-primary-200', textColor: 'text-neutral-600 dark:text-neutral-600', clip: 'bg-primary-200', hex: '#E5E5E5' },
                                        { shade: '300', bg: 'bg-primary-300', textColor: 'text-neutral-600 dark:text-neutral-600', clip: 'bg-primary-300', hex: '#D4D4D4' },
                                        { shade: '400', bg: 'bg-primary-400', textColor: 'text-neutral-600 dark:text-neutral-600', clip: 'bg-primary-400', hex: '#A3A3A3' },
                                        { shade: '500', bg: 'bg-primary-500', textColor: 'text-white dark:text-white', clip: 'bg-primary-400', hex: '#737373' },
                                        { shade: '600', bg: 'bg-primary-600', textColor: 'text-white dark:text-white', clip: 'bg-primary-600', hex: '#525252' },
                                        { shade: '700', bg: 'bg-primary-700', textColor: 'text-white dark:text-white', clip: 'bg-primary-700', hex: '#404040' },
                                        { shade: '800', bg: 'bg-primary-800', textColor: 'text-white dark:text-white', clip: 'bg-primary-800', hex: '#262626' },
                                        { shade: '900', bg: 'bg-primary-900', textColor: 'text-white dark:text-white', clip: 'bg-primary-900', hex: '#171717' },
                                    ].map((item) => (
                                        <div key={item.shade} className={`color-box h-[190px] cursor-pointer min-w-[120px] ${item.bg} relative p-7 grow`}>
                                            <div className="absolute start-1/2 -translate-x-1/2 bottom-0 text-center mb-7">
                                                <span className={`font-medium text-lg ${item.textColor} block`}>{item.shade}</span>
                                                <span className={`font-medium text-base ${item.textColor} block`} data-clipboard-text={item.clip}>{item.hex}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            {/* Primary End */}
                            {/* Error Start */}
                            <div className="mb-8">
                                <h6 className="text-base mb-6">Error Color</h6>
                                <div className="flex flex-wrap">
                                    {[
                                        { shade: '50', bg: 'bg-danger-50', textColor: 'text-neutral-600 dark:text-neutral-600', clip: 'bg-danger-50 dark:bg-danger-600', hex: '#FAFAFA' },
                                        { shade: '100', bg: 'bg-danger-100', textColor: 'text-neutral-600 dark:text-neutral-600', clip: 'bg-danger-100', hex: '#F5F5F5' },
                                        { shade: '200', bg: 'bg-danger-200', textColor: 'text-neutral-600 dark:text-neutral-600', clip: 'bg-danger-200', hex: '#E5E5E5' },
                                        { shade: '300', bg: 'bg-danger-300', textColor: 'text-neutral-600 dark:text-neutral-600', clip: 'bg-danger-300', hex: '#D4D4D4' },
                                        { shade: '400', bg: 'bg-danger-400', textColor: 'text-neutral-600 dark:text-neutral-600', clip: 'bg-danger-400', hex: '#A3A3A3' },
                                        { shade: '500', bg: 'bg-danger-500', textColor: 'text-white dark:text-white', clip: 'bg-danger-400', hex: '#737373' },
                                        { shade: '600', bg: 'bg-danger-600', textColor: 'text-white dark:text-white', clip: 'bg-danger-600', hex: '#525252' },
                                        { shade: '700', bg: 'bg-danger-700', textColor: 'text-white dark:text-white', clip: 'bg-danger-700', hex: '#404040' },
                                        { shade: '800', bg: 'bg-danger-800', textColor: 'text-white dark:text-white', clip: 'bg-danger-800', hex: '#262626' },
                                        { shade: '900', bg: 'bg-danger-900', textColor: 'text-white dark:text-white', clip: 'bg-danger-900', hex: '#171717' },
                                    ].map((item) => (
                                        <div key={item.shade} className={`color-box h-[190px] cursor-pointer min-w-[120px] ${item.bg} relative p-7 grow`}>
                                            <div className="absolute start-1/2 -translate-x-1/2 bottom-0 text-center mb-7">
                                                <span className={`font-medium text-lg ${item.textColor} block`}>{item.shade}</span>
                                                <span className={`font-medium text-base ${item.textColor} block`} data-clipboard-text={item.clip}>{item.hex}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            {/* Error End */}
                            {/* Success Start */}
                            <div className="mb-8">
                                <h6 className="text-base mb-6">Success Color</h6>
                                <div className="flex flex-wrap">
                                    {[
                                        { shade: '50', bg: 'bg-success-50', textColor: 'text-neutral-600 dark:text-neutral-600', clip: 'bg-success-50 dark:bg-success-600', hex: '#FAFAFA' },
                                        { shade: '100', bg: 'bg-success-100', textColor: 'text-neutral-600 dark:text-neutral-600', clip: 'bg-success-100', hex: '#F5F5F5' },
                                        { shade: '200', bg: 'bg-success-200', textColor: 'text-neutral-600 dark:text-neutral-600', clip: 'bg-success-200', hex: '#E5E5E5' },
                                        { shade: '300', bg: 'bg-success-300', textColor: 'text-neutral-600 dark:text-neutral-600', clip: 'bg-success-300', hex: '#D4D4D4' },
                                        { shade: '400', bg: 'bg-success-400', textColor: 'text-neutral-600 dark:text-neutral-600', clip: 'bg-success-400', hex: '#A3A3A3' },
                                        { shade: '500', bg: 'bg-success-500', textColor: 'text-white dark:text-white', clip: 'bg-success-400', hex: '#737373' },
                                        { shade: '600', bg: 'bg-success-600', textColor: 'text-white dark:text-white', clip: 'bg-success-600', hex: '#525252' },
                                        { shade: '700', bg: 'bg-success-700', textColor: 'text-white dark:text-white', clip: 'bg-success-700', hex: '#404040' },
                                        { shade: '800', bg: 'bg-success-800', textColor: 'text-white dark:text-white', clip: 'bg-success-800', hex: '#262626' },
                                        { shade: '900', bg: 'bg-success-900', textColor: 'text-white dark:text-white', clip: 'bg-success-900', hex: '#171717' },
                                    ].map((item) => (
                                        <div key={item.shade} className={`color-box h-[190px] cursor-pointer min-w-[120px] ${item.bg} relative p-7 grow`}>
                                            <div className="absolute start-1/2 -translate-x-1/2 bottom-0 text-center mb-7">
                                                <span className={`font-medium text-lg ${item.textColor} block`}>{item.shade}</span>
                                                <span className={`font-medium text-base ${item.textColor} block`} data-clipboard-text={item.clip}>{item.hex}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            {/* Success End */}
                            {/* Warning Start */}
                            <div className="mb-8">
                                <h6 className="text-base mb-6">Warning Color</h6>
                                <div className="flex flex-wrap">
                                    {[
                                        { shade: '50', bg: 'bg-warning-50', textColor: 'text-neutral-600 dark:text-neutral-600', clip: 'bg-warning-50 dark:bg-warning-600', hex: '#FAFAFA' },
                                        { shade: '100', bg: 'bg-warning-100', textColor: 'text-neutral-600 dark:text-neutral-600', clip: 'bg-warning-100', hex: '#F5F5F5' },
                                        { shade: '200', bg: 'bg-warning-200', textColor: 'text-neutral-600 dark:text-neutral-600', clip: 'bg-warning-200', hex: '#E5E5E5' },
                                        { shade: '300', bg: 'bg-warning-300', textColor: 'text-neutral-600 dark:text-neutral-600', clip: 'bg-warning-300', hex: '#D4D4D4' },
                                        { shade: '400', bg: 'bg-warning-400', textColor: 'text-neutral-600 dark:text-neutral-600', clip: 'bg-warning-400', hex: '#A3A3A3' },
                                        { shade: '500', bg: 'bg-warning-500', textColor: 'text-white dark:text-white', clip: 'bg-warning-400', hex: '#737373' },
                                        { shade: '600', bg: 'bg-warning-600', textColor: 'text-white dark:text-white', clip: 'bg-warning-600', hex: '#525252' },
                                        { shade: '700', bg: 'bg-warning-700', textColor: 'text-white dark:text-white', clip: 'bg-warning-700', hex: '#404040' },
                                        { shade: '800', bg: 'bg-warning-800', textColor: 'text-white dark:text-white', clip: 'bg-warning-800', hex: '#262626' },
                                        { shade: '900', bg: 'bg-warning-900', textColor: 'text-white dark:text-white', clip: 'bg-warning-900', hex: '#171717' },
                                    ].map((item) => (
                                        <div key={item.shade} className={`color-box h-[190px] cursor-pointer min-w-[120px] ${item.bg} relative p-7 grow`}>
                                            <div className="absolute start-1/2 -translate-x-1/2 bottom-0 text-center mb-7">
                                                <span className={`font-medium text-lg ${item.textColor} block`}>{item.shade}</span>
                                                <span className={`font-medium text-base ${item.textColor} block`} data-clipboard-text={item.clip}>{item.hex}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            {/* Warning End */}
                            {/* Info Start */}
                            <div className="mb-8">
                                <h6 className="text-base mb-6">Info Color</h6>
                                <div className="flex flex-wrap">
                                    {[
                                        { shade: '50', bg: 'bg-info-50', textColor: 'text-neutral-600 dark:text-neutral-600', clip: 'bg-info-50 dark:bg-info-600', hex: '#FAFAFA' },
                                        { shade: '100', bg: 'bg-info-100', textColor: 'text-neutral-600 dark:text-neutral-600', clip: 'bg-info-100', hex: '#F5F5F5' },
                                        { shade: '200', bg: 'bg-info-200', textColor: 'text-neutral-600 dark:text-neutral-600', clip: 'bg-info-200', hex: '#E5E5E5' },
                                        { shade: '300', bg: 'bg-info-300', textColor: 'text-neutral-600 dark:text-neutral-600', clip: 'bg-info-300', hex: '#D4D4D4' },
                                        { shade: '400', bg: 'bg-info-400', textColor: 'text-neutral-600 dark:text-neutral-600', clip: 'bg-info-400', hex: '#A3A3A3' },
                                        { shade: '500', bg: 'bg-info-500', textColor: 'text-white dark:text-white', clip: 'bg-info-400', hex: '#737373' },
                                        { shade: '600', bg: 'bg-info-600', textColor: 'text-white dark:text-white', clip: 'bg-info-600', hex: '#525252' },
                                        { shade: '700', bg: 'bg-info-700', textColor: 'text-white dark:text-white', clip: 'bg-info-700', hex: '#404040' },
                                        { shade: '800', bg: 'bg-info-800', textColor: 'text-white dark:text-white', clip: 'bg-info-800', hex: '#262626' },
                                        { shade: '900', bg: 'bg-info-900', textColor: 'text-white dark:text-white', clip: 'bg-info-900', hex: '#171717' },
                                    ].map((item) => (
                                        <div key={item.shade} className={`color-box h-[190px] cursor-pointer min-w-[120px] ${item.bg} relative p-7 grow`}>
                                            <div className="absolute start-1/2 -translate-x-1/2 bottom-0 text-center mb-7">
                                                <span className={`font-medium text-lg ${item.textColor} block`}>{item.shade}</span>
                                                <span className={`font-medium text-base ${item.textColor} block`} data-clipboard-text={item.clip}>{item.hex}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            {/* Info End */}

                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Colors;
