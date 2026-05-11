import { useEffect } from 'react';
import { Breadcrumb } from '@/components/Breadcrumb';

const Index8 = () => {
    useEffect(() => {
        // ===================== Average Enrollment Rate Start ===============================
        function createChartTwo(chartId: string, color1: string, color2: string) {
            var options = {
                series: [{ name: "series1", data: [48, 35, 55, 32, 48, 30, 55, 50, 57] }, { name: "series2", data: [12, 20, 15, 26, 22, 60, 40, 48, 25] }],
                legend: { show: false },
                chart: { type: "area", width: "100%", height: 270, toolbar: { show: false }, padding: { left: 0, right: 0, top: 0, bottom: 0 } },
                dataLabels: { enabled: false },
                stroke: { curve: "smooth", width: 3, colors: [color1, color2], lineCap: "round" },
                grid: { show: true, borderColor: "#D1D5DB", strokeDashArray: 1, position: "back", xaxis: { lines: { show: false } }, yaxis: { lines: { show: true } }, row: { colors: undefined, opacity: 0.5 }, column: { colors: undefined, opacity: 0.5 }, padding: { top: -20, right: 0, bottom: -10, left: 0 } },
                fill: { type: "gradient", colors: [color1, color2], gradient: { shade: "light", type: "vertical", shadeIntensity: 0.5, gradientToColors: [undefined, `${color2}00`], inverseColors: false, opacityFrom: [0.4, 0.6], opacityTo: [0.3, 0.3], stops: [0, 100] } },
                markers: { colors: [color1, color2], strokeWidth: 3, size: 0, hover: { size: 10 } },
                xaxis: { labels: { show: false }, categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], tooltip: { enabled: false } },
                yaxis: { labels: { formatter: function(value: number) { return "$" + value + "k"; }, style: { fontSize: "14px" } } },
                tooltip: { x: { format: "dd/MM/yy HH:mm" } }
            };
            var chart = new (window as any).ApexCharts(document.querySelector(`#${chartId}`), options);
            chart.render();
        }
        createChartTwo("enrollmentChart", "#487FFF", "#FF9F29");

        // ================================ User Activities Donut chart ================================
        var options2 = {
            series: [30, 25], colors: ["#FF9F29", "#45B369"], labels: ["Female", "Male"],
            legend: { show: false },
            chart: { type: "donut", height: 260, sparkline: { enabled: true }, margin: { top: 0, right: 0, bottom: 0, left: 0 }, padding: { top: 0, right: 0, bottom: 0, left: 0 } },
            stroke: { width: 0 }, dataLabels: { enabled: false },
            responsive: [{ breakpoint: 480, options: { chart: { width: 200 }, legend: { position: "bottom" } } }],
        };
        var chart2 = new (window as any).ApexCharts(document.querySelector("#statisticsDonutChart"), options2);
        chart2.render();

        // ================================ Client Payment Status chart ================================
        var options3 = {
            series: [{ name: "Net Profit", data: [44, 100, 40, 56, 30, 58, 50] }, { name: "Free Cash", data: [60, 120, 60, 90, 50, 95, 90] }],
            colors: ["#45B369", "#FF9F29"], labels: ["Active", "New", "Total"],
            legend: { show: false },
            chart: { type: "bar", height: 260, toolbar: { show: false } },
            grid: { show: true, borderColor: "#D1D5DB", strokeDashArray: 4, position: "back" },
            plotOptions: { bar: { borderRadius: 4, columnWidth: 8 } },
            dataLabels: { enabled: false },
            states: { hover: { filter: { type: "none" } } },
            stroke: { show: true, width: 0, colors: ["transparent"] },
            xaxis: { categories: ["Mon", "Tues", "Wed", "Thurs", "Fri", "Sat", "Sun"] },
            fill: { opacity: 1, width: 18 },
        };
        var chart3 = new (window as any).ApexCharts(document.querySelector("#paymentStatusChart"), options3);
        chart3.render();

        // ================================= Multiple Radial Bar Chart =============================
        var options4 = {
            series: [80, 40, 10],
            chart: { height: 300, type: "radialBar" },
            colors: ["#3D7FF9", "#ff9f29", "#16a34a"],
            stroke: { lineCap: "round" },
            plotOptions: { radialBar: { hollow: { size: "10%" }, dataLabels: { name: { fontSize: "16px" }, value: { fontSize: "16px" } }, track: { margin: 20 } } },
            labels: ["Cardiology", "Psychiatry", "Pediatrics"],
        };
        var chart4 = new (window as any).ApexCharts(document.querySelector("#radialMultipleBar"), options4);
        chart4.render();
    }, []);

    const doctors = [
        { img: 'doctor-img1.png', name: 'Dr. Davis', specialty: 'Cardiology', available: true },
        { img: 'doctor-img2.png', name: 'Dr. Riead', specialty: 'Orthopedics', available: true },
        { img: 'doctor-img3.png', name: 'Albert Flores', specialty: 'Ophthalmology', available: false },
        { img: 'doctor-img4.png', name: 'Dr. Smith', specialty: 'Cardiology', available: true },
        { img: 'doctor-img6.png', name: 'Dr. Johnson', specialty: 'Cardiology', available: false },
        { img: 'doctor-img5.png', name: 'Dr. Martinez', specialty: 'Cardiology', available: true },
    ];

    const treatments = [
        { img: 'treatment-icon1.png', name: 'Psychiatry', count: '57 Doctors', bg: 'bg-info-600/10' },
        { img: 'treatment-icon2.png', name: 'Orthopedic', count: '85 Doctors', bg: 'bg-success-600/10' },
        { img: 'treatment-icon3.png', name: 'Cardiology', count: '60 Doctors', bg: 'bg-lilac-600/10' },
        { img: 'treatment-icon4.png', name: 'Pediatrics', count: '120 Doctors', bg: 'bg-warning-600/10' },
        { img: 'treatment-icon5.png', name: 'Neurology', count: '25 Doctors', bg: 'bg-danger-600/10' },
        { img: 'treatment-icon6.png', name: 'Gastroenterology', count: '95 Doctors', bg: 'bg-primary-600/10' },
    ];

    const documents = [
        { img: 'icon-pdf.png', name: 'Checkup Result.pdf', size: '2.5mb' },
        { img: 'icon-text.png', name: 'Checkup Result.doc', size: '2mb' },
        { img: 'icon-pdf.png', name: 'Prescription.pdf', size: '3mb' },
        { img: 'icon-text.png', name: 'Xray Result.doc', size: '3mb' },
        { img: 'icon-pdf.png', name: 'Glucose Level Report.pdf', size: '3mb' },
        { img: 'icon-text.png', name: 'Checkup Result.doc', size: '2mb' },
    ];

    const appointments = [
        { name: 'General Checkup', id: '#63254', date: '27 Mar 2025', status: 'Completed', statusClass: 'bg-success-focus text-success-main dark:text-success-main' },
        { name: 'Blood test results', id: '3.053 ETH', date: '2h 5m 40s', status: 'Canceled', statusClass: 'bg-danger-focus text-danger-main dark:text-danger-main' },
        { name: 'Heart Checkup', id: '3.053 ETH', date: '2h 5m 40s', status: 'Completed', statusClass: 'bg-success-focus text-success-main dark:text-success-main' },
        { name: 'Vaccination', id: '3.053 ETH', date: '2h 5m 40s', status: 'Canceled', statusClass: 'bg-danger-focus text-danger-main dark:text-danger-main' },
        { name: 'Dental Cleanup', id: '3.053 ETH', date: '2h 5m 40s', status: 'Completed', statusClass: 'bg-success-focus text-success-main dark:text-success-main' },
        { name: 'Follow up Appointment', id: '3.053 ETH', date: '2h 5m 40s', status: 'Canceled', statusClass: 'bg-danger-focus text-danger-main dark:text-danger-main' },
        { name: 'General Checkup', id: '#63254', date: '27 Mar 2025', status: 'Completed', statusClass: 'bg-success-focus text-success-main dark:text-success-main' },
    ];

    return (
        <>
            <Breadcrumb title="Dashboard" subTitle="Medical" />

            <div className="grid grid-cols-1 3xl:grid-cols-12 gap-6">
                <div className="col-span-12 3xl:col-span-9">
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-6">
                        {[
                            { icon: 'ri-group-fill', count: '650', label: 'Doctors', desc: <><span className="text-cyan-600 dark:text-cyan-600">4</span> Doctors joined this week</>, bg: 'from-cyan-600/10', color: 'cyan' },
                            { icon: 'ri-award-fill', count: '570', label: 'Staffs', desc: <><span className="text-lilac-600 dark:text-lilac-600">8</span> Staffs on vacation</>, bg: 'from-lilac-600/10', color: 'lilac' },
                            { icon: 'ri-group-fill', count: '15,750', label: 'Patients', desc: <><span className="text-primary-600 dark:text-primary-600">170</span> New patients admitted</>, bg: 'from-primary-600/10', color: 'primary' },
                            { icon: 'ri-wallet-3-fill', count: '$42,400', label: 'Pharmacies', desc: <><span className="text-success-600 dark:text-success-600">60,000 </span> Medicine on reserve</>, bg: 'from-success-600/10', color: 'success' },
                        ].map((stat, idx) => (
                            <div key={idx} className="col-span-12 sm:col-span-6 xl:col-span-4 2xl:col-span-3">
                                <div className={`card border-0 p-4 shadow-[0_0.25rem_1.875rem_rgba(46,45,116,0.05)] rounded-lg h-full bg-gradient-to-l ${stat.bg} to-bg-white`}>
                                    <div className="card-body p-0">
                                        <div className="flex flex-wrap items-center justify-between gap-1 mb-2">
                                            <div className="flex items-center gap-2">
                                                <span className={`w-12 h-12 bg-${stat.color}-600/25 text-${stat.color}-600 dark:text-${stat.color}-600 flex-shrink-0 flex justify-center items-center rounded-full h6 mb-0`}>
                                                    <i className={stat.icon}></i>
                                                </span>
                                                <div>
                                                    <h6 className="font-semibold mb-0.5">{stat.count}</h6>
                                                    <span className="font-medium text-gray-600 text-sm">{stat.label}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <p className="text-sm mb-0 text-gray-600">{stat.desc}</p>
                                    </div>
                                </div>
                            </div>
                        ))}

                        {/* Earning Statistic */}
                        <div className="col-span-12 2xl:col-span-12">
                            <div className="card border-0 h-full">
                                <div className="card-header">
                                    <div className="flex items-center gap-2 justify-between">
                                        <h6 className="mb-0 font-bold text-lg">Earning Statistic</h6>
                                        <select className="form-select form-select-sm w-auto bg-base border border-neutral-600/25 text-gray-600 dark:text-white dark:bg-gray-800 !pe-7">
                                            <option>This Month</option>
                                            <option>This Week</option>
                                            <option>This Year</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="card-body p-1.5">
                                    <ul className="flex flex-wrap items-center justify-center my-3 gap-3">
                                        <li className="flex items-center gap-2">
                                            <span className="w-3 h-2 rounded-[50rem] bg-primary-600"></span>
                                            <span className="text-gray-600 text-sm font-semibold">New Patient: <span className="text-gray-900 font-bold">50</span></span>
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <span className="w-3 h-2 rounded-[50rem] bg-warning-600"></span>
                                            <span className="text-gray-600 text-sm font-semibold">Old Patient: <span className="text-gray-900 font-bold"> 500</span></span>
                                        </li>
                                    </ul>
                                    <div id="enrollmentChart" className="apexcharts-tooltip-style-1 apexcharts-yaxis"></div>
                                </div>
                            </div>
                        </div>

                        {/* Patient Visited by Department */}
                        <div className="col-span-12 lg:col-span-6">
                            <div className="card border-0 h-full">
                                <div className="card-header">
                                    <div className="flex items-center gap-2 justify-between">
                                        <h6 className="mb-0 font-bold text-lg">Patient Visited by Department</h6>
                                    </div>
                                </div>
                                <div className="card-body p-1.5 flex items-center gap-4">
                                    <div id="radialMultipleBar"></div>
                                    <ul className="flex flex-col gap-3">
                                        <li><span className="text-lg">Cardiology: <span className="text-primary-600 dark:text-primary-600 font-semibold">80%</span> </span></li>
                                        <li><span className="text-lg">Psychiatry: <span className="text-warning-600 dark:text-warning-600 font-semibold">40%</span> </span></li>
                                        <li><span className="text-lg">Pediatrics: <span className="text-success-600 dark:text-success-600 font-semibold">10%</span> </span></li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* Patient Visit By Gender */}
                        <div className="col-span-12 lg:col-span-6">
                            <div className="card border-0 h-full">
                                <div className="card-header">
                                    <div className="flex items-center gap-2 justify-between">
                                        <h6 className="mb-0 font-bold text-lg">Patient Visit By Gender</h6>
                                        <select className="form-select form-select-sm w-auto bg-base border border-neutral-600/25 text-gray-600 dark:text-white dark:bg-gray-800 !pe-7">
                                            <option>This Month</option>
                                            <option>This Week</option>
                                            <option>This Year</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="card-body p-1.5">
                                    <ul className="flex flex-wrap items-center justify-center my-3 gap-3">
                                        <li className="flex items-center gap-2">
                                            <span className="w-3 h-2 rounded-[50rem] bg-warning-600"></span>
                                            <span className="text-gray-600 text-sm font-semibold">Male: <span className="text-gray-900 font-bold">200</span></span>
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <span className="w-3 h-2 rounded-[50rem] bg-success-600"></span>
                                            <span className="text-gray-600 text-sm font-semibold">Female: <span className="text-gray-900 font-bold"> 450</span></span>
                                        </li>
                                    </ul>
                                    <div id="paymentStatusChart" className="margin-16-minus y-value-left"></div>
                                </div>
                            </div>
                        </div>

                        {/* Doctors List */}
                        <div className="col-span-12 2xl:col-span-4">
                            <div className="card border-0">
                                <div className="card-header border-bottom">
                                    <div className="flex items-center gap-2 justify-between">
                                        <h6 className="mb-0 font-bold text-lg">Doctors List</h6>
                                        <a href="javascript:void(0)" className="flex-shrink-0 text-primary-600 dark:text-primary-600 hover-text-primary flex items-center gap-1">
                                            View All
                                            <iconify-icon icon="solar:alt-arrow-right-linear" className="icon"></iconify-icon>
                                        </a>
                                    </div>
                                </div>
                                <div className="card-body">
                                    <div className="flex flex-col gap-6">
                                        {doctors.map((doc, idx) => (
                                            <div key={idx} className="flex items-center justify-between gap-3">
                                                <div className="flex items-center">
                                                    <img src={`/assets/images/home-eight/${doc.img}`} alt="" className="w-10 h-10 rounded-full flex-shrink-0 me-3 overflow-hidden" />
                                                    <div className="flex-grow-1">
                                                        <h6 className="text-base mb-0">{doc.name}</h6>
                                                        <span className="text-sm text-gray-600 font-medium">{doc.specialty}</span>
                                                    </div>
                                                </div>
                                                <span className={`${doc.available ? 'bg-success-focus text-success-main dark:text-success-main' : 'bg-danger-focus text-danger-main dark:text-danger-main'} px-2.5 py-1 rounded-lg font-medium text-sm`}>
                                                    {doc.available ? 'Available' : 'Not Available'}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Latest Appointments */}
                        <div className="col-span-12 2xl:col-span-8">
                            <div className="card border-0 h-full">
                                <div className="card-header border-bottom bg-base py-4 px-6 flex items-center justify-between">
                                    <h6 className="text-lg font-semibold mb-0">Latest Appointments</h6>
                                    <a href="javascript:void(0)" className="flex-shrink-0 text-primary-600 dark:text-primary-600 hover-text-primary flex items-center gap-1">
                                        View All
                                        <iconify-icon icon="solar:alt-arrow-right-linear" className="icon"></iconify-icon>
                                    </a>
                                </div>
                                <div className="card-body p-0">
                                    <div className="table-responsive scroll-sm">
                                        <table className="table bordered-table mb-0 rounded-0 border-0">
                                            <thead>
                                                <tr>
                                                    <th scope="col" className="bg-transparent rounded-0">Name</th>
                                                    <th scope="col" className="bg-transparent rounded-0">ID</th>
                                                    <th scope="col" className="bg-transparent rounded-0">Date</th>
                                                    <th scope="col" className="bg-transparent rounded-0">Status</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {appointments.map((apt, idx) => (
                                                    <tr key={idx}>
                                                        <td>{apt.name}</td>
                                                        <td>{apt.id}</td>
                                                        <td>{apt.date}</td>
                                                        <td><span className={`${apt.statusClass} px-2.5 py-1 rounded-lg font-medium text-sm`}>{apt.status}</span></td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-span-12 3xl:col-span-3">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                        {/* Total Income */}
                        <div className="col-span-12 2xl:col-span-6 md:col-span-6 3xl:col-span-12">
                            <div className="card border-0 h-full rounded-lg">
                                <div className="card-header border-bottom flex items-center flex-wrap gap-2 justify-between">
                                    <h6 className="mb-0 font-bold text-lg">Total Income</h6>
                                    <div className="">
                                        <select className="form-select form-select-sm w-auto bg-base border border-neutral-600/25 text-gray-600 dark:text-white dark:bg-gray-800 !pe-7">
                                            <option>This Month</option>
                                            <option>This Week</option>
                                            <option>This Year</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="card-body p-1.5">
                                    <div className="relative">
                                        <div id="statisticsDonutChart" className="mt-9 flex-grow-1 apexcharts-tooltip-z-none title-style circle-none"></div>
                                        <div className="text-center absolute top-1/2 start-1/2 -translate-y-1/2 -translate-x-1/2">
                                            <span className="text-gray-600">Income</span>
                                            <h6 className="">$28,500</h6>
                                        </div>
                                    </div>
                                    <ul className="grid grid-cols-2 gap-6 mt-3">
                                        <li className="flex flex-col items-center">
                                            <div className="flex items-center gap-2">
                                                <span className="w-3 h-2 rounded-[50rem] bg-warning-600"></span>
                                                <span className="text-gray-600 text-sm font-normal">Net Income</span>
                                            </div>
                                            <h6 className="text-gray-900 font-bold mb-0">$50,000</h6>
                                        </li>
                                        <li className="flex flex-col items-center">
                                            <div className="flex items-center gap-2">
                                                <span className="w-3 h-2 rounded-[50rem] bg-success-600"></span>
                                                <span className="text-gray-600 text-sm font-normal">Commission </span>
                                            </div>
                                            <h6 className="text-gray-900 font-bold mb-0">$20,000</h6>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* Available Treatments */}
                        <div className="col-span-12 2xl:col-span-6 md:col-span-6 3xl:col-span-12">
                            <div className="card border-0">
                                <div className="card-header">
                                    <div className="flex items-center gap-2 justify-between">
                                        <h6 className="mb-0 font-bold text-lg">Available Treatments</h6>
                                        <a href="javascript:void(0)" className="flex-shrink-0 text-primary-600 dark:text-primary-600 hover-text-primary flex items-center gap-1">
                                            View All
                                            <iconify-icon icon="solar:alt-arrow-right-linear" className="icon"></iconify-icon>
                                        </a>
                                    </div>
                                </div>
                                <div className="card-body">
                                    {treatments.map((t, idx) => (
                                        <div key={idx} className={`flex items-center justify-between gap-3 ${idx < treatments.length - 1 ? 'mb-6' : 'mb-0'}`}>
                                            <div className="flex items-center gap-3">
                                                <div className={`w-10 h-10 rounded-full flex-shrink-0 ${t.bg} flex justify-center items-center`}>
                                                    <img src={`/assets/images/home-eight/${t.img}`} alt="" className="" />
                                                </div>
                                                <div className="flex-grow-1">
                                                    <h6 className="text-base mb-0 font-normal">{t.name}</h6>
                                                    <span className="text-sm text-gray-600 font-normal">{t.count}</span>
                                                </div>
                                            </div>
                                            <span className="text-gray-600">08:45 AM</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Health Reports Document */}
                        <div className="col-span-12 2xl:col-span-6 md:col-span-6 3xl:col-span-12">
                            <div className="card border-0">
                                <div className="card-header">
                                    <div className="flex items-center gap-2 justify-between">
                                        <h6 className="mb-0 font-bold text-lg line-clamp-1">Health Reports Document</h6>
                                        <a href="javascript:void(0)" className="flex-shrink-0 text-primary-600 dark:text-primary-600 hover-text-primary flex items-center gap-1">
                                            View All
                                            <iconify-icon icon="solar:alt-arrow-right-linear" className="icon"></iconify-icon>
                                        </a>
                                    </div>
                                </div>
                                <div className="card-body">
                                    <div className="flex flex-col gap-4">
                                        {documents.map((doc, idx) => (
                                            <div key={idx} className="flex items-center justify-between gap-3">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex-shrink-0">
                                                        <img src={`/assets/images/home-eight/${doc.img}`} alt="" className="" />
                                                    </div>
                                                    <div className="flex-grow-1">
                                                        <h6 className="text-base mb-0 font-normal">{doc.name}</h6>
                                                        <span className="text-xs text-gray-600 font-normal">{doc.size}</span>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <button type="button" className="w-8 h-8 d-inline-flex justify-center items-center bg-danger-600/10 hover:bg-danger-600 hover:text-white duration-300 active:scale-75 text-danger-600 bg-hover-danger-600 text-hover-white text-base rounded-full">
                                                        <i className="ri-delete-bin-5-line"></i>
                                                    </button>
                                                    <button type="button" className="w-8 h-8 d-inline-flex justify-center items-center bg-success-600/10 hover:bg-success-600 active:scale-75 hover:text-white duration-300 text-success-600 bg-hover-success-600 text-hover-white text-base rounded-full">
                                                        <i className="ri-download-2-fill"></i>
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Index8;
