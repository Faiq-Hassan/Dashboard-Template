import { Breadcrumb } from '@/components/Breadcrumb';
import { usePageScript } from '@/hooks/usePageScript';

const ColumnChart = () => {
    usePageScript('/assets/js/columnChartPageChart.js');

    return (
        <>
            <Breadcrumb title="Column Chart" subTitle="Components / Column Chart" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="card h-full p-0 border-0 overflow-hidden">
                    <div className="card-header border-b border-neutral-200 dark:border-neutral-600 bg-white dark:bg-neutral-700 py-4 px-6">
                        <h6 className="text-lg font-semibold mb-0">Column Charts</h6>
                    </div>
                    <div className="card-body p-6">
                        <div id="columnChart" className=""></div>
                    </div>
                </div>
                <div className="card h-full p-0 border-0 overflow-hidden">
                    <div className="card-header border-b border-neutral-200 dark:border-neutral-600 bg-white dark:bg-neutral-700 py-4 px-6">
                        <h6 className="text-lg font-semibold mb-0">Column Charts</h6>
                    </div>
                    <div className="card-body p-6">
                        <div id="columnGroupBarChart" className=""></div>
                    </div>
                </div>
                <div className="card h-full p-0 border-0 overflow-hidden">
                    <div className="card-header border-b border-neutral-200 dark:border-neutral-600 bg-white dark:bg-neutral-700 py-4 px-6">
                        <h6 className="text-lg font-semibold mb-0">Group Column</h6>
                    </div>
                    <div className="card-body p-6">
                        <div id="groupColumnBarChart" className=""></div>
                    </div>
                </div>
                <div className="card h-full p-0 border-0 overflow-hidden">
                    <div className="card-header border-b border-neutral-200 dark:border-neutral-600 bg-white dark:bg-neutral-700 py-4 px-6">
                        <h6 className="text-lg font-semibold mb-0">Simple Column</h6>
                    </div>
                    <div className="card-body p-6">
                        <div id="upDownBarchart"></div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ColumnChart;
