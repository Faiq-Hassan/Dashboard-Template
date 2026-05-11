import { useEffect } from 'react';
import { Breadcrumb } from '@/components/Breadcrumb';

const Progress = () => {
    useEffect(() => {
        // Floating progress bar
        const progressWrappers = document.querySelectorAll('.progress-wrapper');
        progressWrappers.forEach((wrapper) => {
            const percentage = wrapper.getAttribute('data-perc');
            const floatingLabel = wrapper.querySelector('.floating-label') as HTMLElement;
            if (floatingLabel && percentage) {
                floatingLabel.style.setProperty('--left-percentage', percentage);
                // Trigger reflow to restart animation
                void floatingLabel.offsetWidth;
                floatingLabel.style.animationName = 'none';
                floatingLabel.style.left = percentage;
                floatingLabel.style.animationName = 'animateFloatingLabel';
            }
        });

        // Semi Circle progress bar
        const progressBars = document.querySelectorAll('.progressBar');
        progressBars.forEach((bar) => {
            const circleBar = bar.querySelector('.circleBar') as HTMLElement;
            const barNumber = bar.querySelector('.barNumber') as HTMLElement;
            if (circleBar && barNumber) {
                const perc = parseInt(barNumber.textContent || '0', 10);
                let current = 0;
                const duration = 3000;
                const startTime = performance.now();
                const animate = (now: number) => {
                    const elapsed = now - startTime;
                    const progress = Math.min(elapsed / duration, 1);
                    current = Math.floor(perc * progress);
                    circleBar.style.transform = `rotate(${45 + current * 1.8}deg)`;
                    barNumber.textContent = String(current);
                    if (progress < 1) {
                        requestAnimationFrame(animate);
                    }
                };
                requestAnimationFrame(animate);
            }
        });
    }, []);

    return (
        <>
            <Breadcrumb title="Progress Bar" subTitle="Components / Progress Bar" />

            <div className="grid sm:grid-cols-12 gap-6">
                <div className="col-span-12 sm:col-span-6">
                    <div className="card p-0 overflow-hidden relative rounded-xl border-0">
                        <div className="card-header py-4 px-6 bg-white dark:bg-neutral-700 border-b border-neutral-200 dark:border-neutral-600">
                            <h6 className="text-lg mb-0">Default Progress</h6>
                        </div>
                        <div className="card-body p-6">

                            <div className="flex items-center flex-col gap-6">
                                <div className="w-full bg-primary-600/10 rounded-full h-2">
                                    <div className="bg-primary-600 h-2 rounded-full dark:bg-primary-600" style={{ width: '20%' }}></div>
                                </div>

                                <div className="w-full bg-primary-600/10 rounded-full h-2">
                                    <div className="bg-primary-600 h-2 rounded-full dark:bg-primary-600" style={{ width: '35%' }}></div>
                                </div>

                                <div className="w-full bg-primary-600/10 rounded-full h-2">
                                    <div className="bg-primary-600 h-2 rounded-full dark:bg-primary-600" style={{ width: '50%' }}></div>
                                </div>

                                <div className="w-full bg-primary-600/10 rounded-full h-2">
                                    <div className="bg-primary-600 h-2 rounded-full dark:bg-primary-600" style={{ width: '75%' }}></div>
                                </div>

                                <div className="w-full bg-primary-600/10 rounded-full h-2">
                                    <div className="bg-primary-600 h-2 rounded-full dark:bg-primary-600" style={{ width: '90%' }}></div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
                <div className="col-span-12 sm:col-span-6">
                    <div className="card p-0 overflow-hidden relative rounded-xl border-0">
                        <div className="card-header py-4 px-6 bg-white dark:bg-neutral-700 border-b border-neutral-200 dark:border-neutral-600">
                            <h6 className="text-lg mb-0">Progress with multiple color</h6>
                        </div>
                        <div className="card-body p-6">

                            <div className="flex items-center flex-col gap-6">
                                <div className="w-full bg-primary-600/10 rounded-full h-2">
                                    <div className="bg-primary-600 h-2 rounded-full dark:bg-primary-600" style={{ width: '20%' }}></div>
                                </div>

                                <div className="w-full bg-success-600/10 rounded-full h-2">
                                    <div className="bg-success-600 h-2 rounded-full dark:bg-success-600" style={{ width: '35%' }}></div>
                                </div>

                                <div className="w-full bg-info-600/10 rounded-full h-2">
                                    <div className="bg-info-600 h-2 rounded-full dark:bg-info-600" style={{ width: '50%' }}></div>
                                </div>

                                <div className="w-full bg-warning-600/10 rounded-full h-2">
                                    <div className="bg-warning-600 h-2 rounded-full dark:bg-warning-600" style={{ width: '75%' }}></div>
                                </div>

                                <div className="w-full bg-danger-600/10 rounded-full h-2">
                                    <div className="bg-danger-600 h-2 rounded-full dark:bg-danger-600" style={{ width: '90%' }}></div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
                <div className="col-span-12 sm:col-span-6">
                    <div className="card p-0 overflow-hidden relative rounded-xl border-0">
                        <div className="card-header py-4 px-6 bg-white dark:bg-neutral-700 border-b border-neutral-200 dark:border-neutral-600">
                            <h6 className="text-lg mb-0">Progress with right label</h6>
                        </div>
                        <div className="card-body p-6">

                            <div className="flex flex-col gap-6">
                                <div className="flex items-center gap-4 w-full">
                                    <div className="w-full bg-primary-600/10 rounded-full h-2">
                                        <div className="bg-primary-600 h-2 rounded-full dark:bg-primary-600" style={{ width: '20%' }}></div>
                                    </div>
                                    <span className="text-neutral-600 text-xs font-semibold line-height-1">20%</span>
                                </div>

                                <div className="flex items-center gap-4 w-full">
                                    <div className="w-full bg-primary-600/10 rounded-full h-2">
                                        <div className="bg-primary-600 h-2 rounded-full dark:bg-primary-600" style={{ width: '35%' }}></div>
                                    </div>
                                    <span className="text-neutral-600 text-xs font-semibold line-height-1">35%</span>
                                </div>

                                <div className="flex items-center gap-4 w-full">
                                    <div className="w-full bg-primary-600/10 rounded-full h-2">
                                        <div className="bg-primary-600 h-2 rounded-full dark:bg-primary-600" style={{ width: '50%' }}></div>
                                    </div>
                                    <span className="text-neutral-600 text-xs font-semibold line-height-1">50%</span>
                                </div>

                                <div className="flex items-center gap-4 w-full">
                                    <div className="w-full bg-primary-600/10 rounded-full h-2">
                                        <div className="bg-primary-600 h-2 rounded-full dark:bg-primary-600" style={{ width: '75%' }}></div>
                                    </div>
                                    <span className="text-neutral-600 text-xs font-semibold line-height-1">75%</span>
                                </div>

                                <div className="flex items-center gap-4 w-full">
                                    <div className="w-full bg-primary-600/10 rounded-full h-2">
                                        <div className="bg-primary-600 h-2 rounded-full dark:bg-primary-600" style={{ width: '90%' }}></div>
                                    </div>
                                    <span className="text-neutral-600 text-xs font-semibold line-height-1">90%</span>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
                <div className="col-span-12 sm:col-span-6">
                    <div className="card p-0 overflow-hidden relative rounded-xl border-0">
                        <div className="card-header py-4 px-6 bg-white dark:bg-neutral-700 border-b border-neutral-200 dark:border-neutral-600">
                            <h6 className="text-lg mb-0">Progress with multiple color</h6>
                        </div>
                        <div className="card-body p-6">

                            <div className="flex items-center flex-col gap-6 position-relative">
                                <div className="w-full bg-primary-600/10 rounded-full h-2 overflow-hidden">
                                    <div className="bg-primary-600 h-2 rounded-full dark:bg-primary-600 animate-progress transition-all ease-out duration-1000" style={{ width: '20%' }}></div>
                                </div>

                                <div className="w-full bg-success-600/10 rounded-full h-2 overflow-hidden">
                                    <div className="bg-success-600 h-2 rounded-full dark:bg-success-600 animate-progress transition-all ease-out duration-1000" style={{ width: '35%' }}></div>
                                </div>

                                <div className="w-full bg-info-600/10 rounded-full h-2 overflow-hidden">
                                    <div className="bg-info-600 h-2 rounded-full dark:bg-info-600 animate-progress transition-all ease-out duration-1000" style={{ width: '50%' }}></div>
                                </div>

                                <div className="w-full bg-warning-600/10 rounded-full h-2 overflow-hidden">
                                    <div className="bg-warning-600 h-2 rounded-full dark:bg-warning-600 animate-progress transition-all ease-out duration-1000" style={{ width: '75%' }}></div>
                                </div>

                                <div className="w-full bg-danger-600/10 rounded-full h-2 overflow-hidden">
                                    <div className="bg-danger-600 h-2 rounded-full dark:bg-danger-600 animate-progress transition-all ease-out duration-1000" style={{ width: '90%' }}></div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
                <div className="col-span-12 sm:col-span-6">
                    <div className="card p-0 overflow-hidden relative rounded-xl border-0">
                        <div className="card-header py-4 px-6 bg-white dark:bg-neutral-700 border-b border-neutral-200 dark:border-neutral-600">
                            <h6 className="text-lg mb-0">Gradient Progress</h6>
                        </div>
                        <div className="card-body p-6">

                            <div className="flex items-center flex-col gap-6 position-relative">
                                <div className="w-full bg-gradient-to-l to-primary-600/50 from-primary-600/10 rounded-full h-2 overflow-hidden">
                                    <div className="bg-gradient-to-l to-primary-700 from-primary-500 h-2 rounded-full dark:bg-primary-600 animate-progress transition-all ease-out duration-1000" style={{ width: '20%' }}></div>
                                </div>

                                <div className="w-full bg-gradient-to-l to-success-600/50 from-success-600/10 rounded-full h-2 overflow-hidden">
                                    <div className="bg-gradient-to-l to-success-700 from-success-500 h-2 rounded-full dark:bg-success-600 animate-progress transition-all ease-out duration-1000" style={{ width: '35%' }}></div>
                                </div>

                                <div className="w-full bg-gradient-to-l to-info-600/50 from-info-600/10 rounded-full h-2 overflow-hidden">
                                    <div className="bg-gradient-to-l to-info-700 from-info-500 h-2 rounded-full dark:bg-info-600 animate-progress transition-all ease-out duration-1000" style={{ width: '50%' }}></div>
                                </div>

                                <div className="w-full bg-gradient-to-l to-warning-600/50 from-warning-600/10 rounded-full h-2 overflow-hidden">
                                    <div className="bg-gradient-to-l to-warning-700 from-warning-500 h-2 rounded-full dark:bg-warning-600 animate-progress transition-all ease-out duration-1000" style={{ width: '75%' }}></div>
                                </div>

                                <div className="w-full bg-gradient-to-l to-danger-600/50 from-danger-600/10 rounded-full h-2 overflow-hidden">
                                    <div className="bg-gradient-to-l to-danger-700 from-danger-500 h-2 rounded-full dark:bg-danger-600 animate-progress transition-all ease-out duration-1000" style={{ width: '90%' }}></div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Progress;
