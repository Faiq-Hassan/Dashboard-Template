import { useEffect } from 'react';
import { Breadcrumb } from '@/components/Breadcrumb';

const Index6 = () => {
    useEffect(() => {
        // ===================== Average Enrollment Rate Start ===============================
        function createChartTwo(chartId: string, color1: string, color2: string) {
            var options = {
                series: [{
                    name: "series1",
                    data: [48, 35, 55, 32, 48, 30, 55, 50, 57]
                }, {
                    name: "series2",
                    data: [12, 20, 15, 26, 22, 60, 40, 48, 25]
                }],
                legend: {
                    show: false
                },
                chart: {
                    type: "area",
                    width: "100%",
                    height: 270,
                    toolbar: {
                        show: false
                    },
                    padding: {
                        left: 0,
                        right: 0,
                        top: 0,
                        bottom: 0
                    }
                },
                dataLabels: {
                    enabled: false
                },
                stroke: {
                    curve: "smooth",
                    width: 3,
                    colors: [color1, color2],
                    lineCap: "round"
                },
                grid: {
                    show: true,
                    borderColor: "#D1D5DB",
                    strokeDashArray: 1,
                    position: "back",
                    xaxis: {
                        lines: {
                            show: false
                        }
                    },
                    yaxis: {
                        lines: {
                            show: true
                        }
                    },
                    row: {
                        colors: undefined,
                        opacity: 0.5
                    },
                    column: {
                        colors: undefined,
                        opacity: 0.5
                    },
                    padding: {
                        top: -20,
                        right: 0,
                        bottom: -10,
                        left: 0
                    },
                },
                fill: {
                    type: "gradient",
                    colors: [color1, color2],
                    gradient: {
                        shade: "light",
                        type: "vertical",
                        shadeIntensity: 0.5,
                        gradientToColors: [undefined, `${color2}00`],
                        inverseColors: false,
                        opacityFrom: [0.4, 0.4],
                        opacityTo: [0.3, 0.3],
                        stops: [0, 100],
                    },
                },
                markers: {
                    colors: [color1, color2],
                    strokeWidth: 3,
                    size: 0,
                    hover: {
                        size: 10
                    }
                },
                xaxis: {
                    labels: {
                        show: false
                    },
                    categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
                    tooltip: {
                        enabled: false
                    },
                },
                yaxis: {
                    labels: {
                        formatter: function(value: number) {
                            return "$" + value + "k";
                        },
                        style: {
                            fontSize: "14px"
                        }
                    },
                },
                tooltip: {
                    x: {
                        format: "dd/MM/yy HH:mm"
                    }
                }
            };

            var chart = new (window as any).ApexCharts(document.querySelector(`#${chartId}`), options);
            chart.render();
        }

        createChartTwo("enrollmentChart", "#45B369", "#487fff");
        // ===================== Average Enrollment Rate End ===============================

        // ================================ Users Overview Donut chart Start ================================
        var options2 = {
            series: [500, 500, 500],
            colors: ["#FF9F29", "#487FFF", "#E4F1FF"],
            labels: ["Active", "New", "Total"],
            legend: {
                show: false
            },
            chart: {
                type: "donut",
                height: 270,
                sparkline: {
                    enabled: true
                },
                margin: {
                    top: 0,
                    right: 0,
                    bottom: 0,
                    left: 0
                },
                padding: {
                    top: 0,
                    right: 0,
                    bottom: 0,
                    left: 0
                }
            },
            stroke: {
                width: 0,
            },
            dataLabels: {
                enabled: false
            },
            responsive: [{
                breakpoint: 480,
                options: {
                    chart: {
                        width: 200
                    },
                    legend: {
                        position: "bottom"
                    }
                }
            }],
        };

        var chart2 = new (window as any).ApexCharts(document.querySelector("#userOverviewDonutChart"), options2);
        chart2.render();
        // ================================ Users Overview Donut chart End ================================

        // ================================ Client Payment Status chart Start ================================
        var options3 = {
            series: [{
                name: "Net Profit",
                data: [44, 100, 40, 56, 30, 58, 50]
            }, {
                name: "Free Cash",
                data: [60, 120, 60, 90, 50, 95, 90]
            }],
            colors: ["#45B369", "#FF9F29"],
            labels: ["Active", "New", "Total"],
            legend: {
                show: false
            },
            chart: {
                type: "bar",
                height: 420,
                toolbar: {
                    show: false
                },
            },
            grid: {
                show: true,
                borderColor: "#D1D5DB",
                strokeDashArray: 4,
                position: "back",
            },
            plotOptions: {
                bar: {
                    borderRadius: 4,
                    columnWidth: 8,
                },
            },
            dataLabels: {
                enabled: false
            },
            states: {
                hover: {
                    filter: {
                        type: "none"
                    }
                }
            },
            stroke: {
                show: true,
                width: 0,
                colors: ["transparent"]
            },
            xaxis: {
                categories: ["Mon", "Tues", "Wed", "Thurs", "Fri", "Sat", "Sun"],
            },
            fill: {
                opacity: 1,
                width: 18,
            },
        };

        var chart3 = new (window as any).ApexCharts(document.querySelector("#paymentStatusChart"), options3);
        chart3.render();
        // ================================ Client Payment Status chart End ================================

        // ================================ Animated Radial Progress Bar Start ================================
        const $ = (window as any).jQuery || (window as any).$;
        if ($) {
            $("svg.radial-progress").each(function(this: any, index: number, value: any) {
                $(this).find($("circle.complete")).removeAttr("style");
            });

            $(window).scroll(function() {
                $("svg.radial-progress").each(function(this: any, index: number, value: any) {
                    if (
                        $(window).scrollTop() > $(this).offset().top - ($(window).height() * 0.75) &&
                        $(window).scrollTop() < $(this).offset().top + $(this).height() - ($(window).height() * 0.25)
                    ) {
                        var percent = $(value).data("percentage");
                        var radius = $(this).find($("circle.complete")).attr("r");
                        var circumference = 2 * Math.PI * radius;
                        var strokeDashOffset = circumference - ((percent * circumference) / 100);
                        $(this).find($("circle.complete")).animate({
                            "stroke-dashoffset": strokeDashOffset
                        }, 1250);
                    }
                });
            }).trigger("scroll");
        }
        // ================================ Animated Radial Progress Bar End ================================
    }, []);

    return (
        <>
            <Breadcrumb title="Dashboard" subTitle="LMS / Learning System" />

            <div className="grid grid-cols-1 2xl:grid-cols-12 gap-6">
                {/* ======================= First Row Cards Start =================== */}
                <div className="col-span-12 2xl:col-span-8">
                    <div className="card border-0 rounded-lg p-5">
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                            <div className="col-span-12 md:col-span-6 2xl:col-span-4">
                                <div className="card border-0 p-4 rounded-lg shadow-none bg-gradient-to-l from-[#ffeaf480] dark:from-[#ffeaf41c] to-[#ffe2f0] dark:to-[#ffe2f018] mb-3">
                                    <div className="card-body p-0">
                                        <div className="flex flex-wrap items-center justify-between gap-1 mb-0">
                                            <div className="flex items-center gap-2 mb-3">
                                                <span className="mb-0 w-11 h-11 bg-white dark:bg-neutral-900 text-[#de3ace] dark:text-[#de3ace] text-2xl flex-shrink-0 flex justify-center items-center rounded-full h6">
                                                    <i className="ri-group-fill"></i>
                                                </span>
                                                <div>
                                                    <span className="mb-0 font-medium text-neutral-600 text-lg">Total Students</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between flex-wrap gap-8">
                                            <h5 className="font-semibold mb-0">15,000</h5>
                                            <p className="text-sm mb-0 flex items-center gap-2 text-neutral-500">
                                                <span className="text-white px-1 rounded font-medium bg-success-main text-sm">+2.5k</span>
                                                This Month
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                <div className="card border-0 p-4 rounded-lg shadow-none bg-gradient-to-l from-[#ecddff4d] dark:from-[#ecddff17] to-[#ecddff] dark:to-[#ecddff26] mb-3">
                                    <div className="card-body p-0">
                                        <div className="flex flex-wrap items-center justify-between gap-1 mb-0">
                                            <div className="flex items-center gap-2 mb-3">
                                                <span className="mb-0 w-11 h-11 bg-white dark:bg-neutral-900 text-lilac-600 dark:text-lilac-600 text-2xl flex-shrink-0 flex justify-center items-center rounded-full h6">
                                                    <i className="ri-youtube-fill"></i>
                                                </span>
                                                <div>
                                                    <span className="mb-0 font-medium text-neutral-600 text-lg">Total Courses</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between flex-wrap gap-8">
                                            <h5 className="font-semibold mb-0">420</h5>
                                            <p className="text-sm mb-0 flex items-center gap-2 text-neutral-500">
                                                <span className="text-white px-1 rounded font-medium bg-success-main text-sm">+30</span>
                                                This Month
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                <div className="card border-0 p-4 rounded-lg shadow-none bg-gradient-to-l from-[#ebfaff] dark:from-[#ebfaff2c] to-[#c0f0ff] dark:to-[#c0f0ff23] mb-0">
                                    <div className="card-body p-0">
                                        <div className="flex flex-wrap items-center justify-between gap-1 mb-0">
                                            <div className="flex items-center gap-2 mb-3">
                                                <span className="mb-0 w-11 h-11 bg-white dark:bg-neutral-900 text-cyan-600 dark:text-cyan-600 text-2xl flex-shrink-0 flex justify-center items-center rounded-full h6">
                                                    <i className="ri-money-dollar-circle-fill"></i>
                                                </span>
                                                <div>
                                                    <span className="mb-0 font-medium text-neutral-600 text-lg">Overall Revenue</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between flex-wrap gap-8">
                                            <h5 className="font-semibold mb-0">$50,000</h5>
                                            <p className="text-sm mb-0 flex items-center gap-2 text-neutral-500">
                                                <span className="text-white px-1 rounded font-medium bg-success-main text-sm">+1.5k</span>
                                                This Month
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-span-12 md:col-span-6 2xl:col-span-8">
                                <div className="card-body p-0">
                                    <div className="flex items-center flex-wrap gap-2 justify-between">
                                        <h6 className="mb-2 font-bold text-lg">Average Enrollment Rate</h6>
                                        <div className="">
                                            <select className="form-select form-select-sm w-auto bg-white dark:bg-neutral-800 dark:text-white border text-neutral-600">
                                                <option>Yearly</option>
                                                <option>Monthly</option>
                                                <option>Weekly</option>
                                                <option>Today</option>
                                            </select>
                                        </div>
                                    </div>
                                    <ul className="flex flex-wrap items-center justify-center mt-3 gap-3">
                                        <li className="flex items-center gap-2">
                                            <span className="w-3 h-3 rounded-full bg-primary-600"></span>
                                            <span className="text-neutral-600 text-sm font-semibold">
                                                Paid Course:
                                                <span className="text-primary-light font-bold">350</span>
                                            </span>
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <span className="w-3 h-3 rounded-full bg-success-main"></span>
                                            <span className="text-neutral-600 text-sm font-semibold">
                                                Free Course:
                                                <span className="text-primary-light font-bold">70</span>
                                            </span>
                                        </li>
                                    </ul>
                                    <div className="mt-10">
                                        <div id="enrollmentChart" className="apexcharts-tooltip-style-1"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-span-12 md:col-span-6 2xl:col-span-4">
                    <div className="card border-0 h-full rounded-lg">
                        <div className="card-body p-6 flex flex-col justify-between gap-8">
                            <div className="flex items-center flex-wrap gap-2 justify-between mb-5">
                                <h6 className="font-bold text-lg mb-0">Traffic Sources</h6>
                                <select className="form-select form-select-sm w-auto bg-white dark:bg-neutral-800 dark:text-white border text-neutral-600">
                                    <option>Yearly</option>
                                    <option>Monthly</option>
                                    <option>Weekly</option>
                                    <option>Today</option>
                                </select>
                            </div>
                            <div id="userOverviewDonutChart" className="margin-16-minus y-value-left apexcharts-tooltip-z-none"></div>

                            <ul className="flex flex-wrap items-center justify-between mt-3 gap-3">
                                <li className="flex flex-col gap-2">
                                    <div className="flex items-center gap-2">
                                        <span className="w-3 h-3 rounded-full bg-warning-600"></span>
                                        <span className="text-neutral-600 text-sm font-semibold">Organic Search</span>
                                    </div>
                                    <span className="text-primary-light font-bold">875</span>
                                </li>
                                <li className="flex flex-col gap-2">
                                    <div className="flex items-center gap-2">
                                        <span className="w-3 h-3 rounded-full bg-success-600"></span>
                                        <span className="text-neutral-600 text-sm font-semibold">Referrals</span>
                                    </div>
                                    <span className="text-primary-light font-bold">450</span>
                                </li>
                                <li className="flex flex-col gap-2">
                                    <div className="flex items-center gap-2">
                                        <span className="w-3 h-3 rounded-full bg-primary-600"></span>
                                        <span className="text-neutral-600 text-sm font-semibold">Social Media</span>
                                    </div>
                                    <span className="text-primary-light font-bold">4,305</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                {/* ======================= First Row Cards End =================== */}
                {/* ================== Second Row Cards Start ======================= */}
                {/* Top Categories Card Start */}
                <div className="col-span-12 md:col-span-6 2xl:col-span-4">
                    <div className="card border-0 h-full">
                        <div className="card-header">
                            <div className="flex items-center flex-wrap gap-2 justify-between">
                                <h6 className="font-bold text-lg mb-0">Top Categories</h6>
                                <a href="javascript:void(0)" className="text-primary-600 dark:text-primary-600 hover:text-primary-600 flex items-center gap-1">
                                    View All
                                    <iconify-icon icon="solar:alt-arrow-right-linear" className="icon"></iconify-icon>
                                </a>
                            </div>
                        </div>
                        <div className="card-body">
                            <div className="flex items-center justify-between gap-3 mb-[26px]">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-lg flex-shrink-0 bg-info-50 dark:bg-info-600/20 flex justify-center items-center">
                                        <img src="/assets/images/home-six/category-icon1.png" alt="" className="" />
                                    </div>
                                    <div className="flex-grow-1">
                                        <h6 className="text-base mb-0 font-normal">Web Development</h6>
                                        <span className="text-sm text-neutral-600 font-normal">40+ Courses</span>
                                    </div>
                                </div>
                                <a href="javascript:void(0)" className="w-6 h-6 bg-primary-600/10 text-primary-600 dark:text-primary-600 flex justify-center items-center text-lg hover:bg-primary-600/20 rounded">
                                    <i className="ri-arrow-right-s-line"></i>
                                </a>
                            </div>
                            <div className="flex items-center justify-between gap-3 mb-[26px]">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-lg flex-shrink-0 bg-success-50 dark:bg-success-600/20 flex justify-center items-center">
                                        <img src="/assets/images/home-six/category-icon2.png" alt="" className="" />
                                    </div>
                                    <div className="flex-grow-1">
                                        <h6 className="text-base mb-0 font-normal">Graphic Design</h6>
                                        <span className="text-sm text-neutral-600 font-normal">40+ Courses</span>
                                    </div>
                                </div>
                                <a href="javascript:void(0)" className="w-6 h-6 bg-primary-600/10 text-primary-600 dark:text-primary-600 flex justify-center items-center text-lg hover:bg-primary-600/20 rounded">
                                    <i className="ri-arrow-right-s-line"></i>
                                </a>
                            </div>
                            <div className="flex items-center justify-between gap-3 mb-[26px]">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-lg flex-shrink-0 bg-lilac-50 dark:bg-lilac-600/20 flex justify-center items-center">
                                        <img src="/assets/images/home-six/category-icon3.png" alt="" className="" />
                                    </div>
                                    <div className="flex-grow-1">
                                        <h6 className="text-base mb-0 font-normal">UI/UX Design</h6>
                                        <span className="text-sm text-neutral-600 font-normal">40+ Courses</span>
                                    </div>
                                </div>
                                <a href="javascript:void(0)" className="w-6 h-6 bg-primary-600/10 text-primary-600 dark:text-primary-600 flex justify-center items-center text-lg hover:bg-primary-600/20 rounded">
                                    <i className="ri-arrow-right-s-line"></i>
                                </a>
                            </div>
                            <div className="flex items-center justify-between gap-3 mb-[26px]">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-lg flex-shrink-0 bg-warning-50 dark:bg-warning-600/20 flex justify-center items-center">
                                        <img src="/assets/images/home-six/category-icon4.png" alt="" className="" />
                                    </div>
                                    <div className="flex-grow-1">
                                        <h6 className="text-base mb-0 font-normal">Digital Marketing</h6>
                                        <span className="text-sm text-neutral-600 font-normal">40+ Courses</span>
                                    </div>
                                </div>
                                <a href="javascript:void(0)" className="w-6 h-6 bg-primary-600/10 text-primary-600 dark:text-primary-600 flex justify-center items-center text-lg hover:bg-primary-600/20 rounded">
                                    <i className="ri-arrow-right-s-line"></i>
                                </a>
                            </div>
                            <div className="flex items-center justify-between gap-3 mb-[26px]">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-lg flex-shrink-0 bg-danger-50 dark:bg-danger-600/20 flex justify-center items-center">
                                        <img src="/assets/images/home-six/category-icon5.png" alt="" className="" />
                                    </div>
                                    <div className="flex-grow-1">
                                        <h6 className="text-base mb-0 font-normal">3d Illustration &amp; Art Design</h6>
                                        <span className="text-sm text-neutral-600 font-normal">40+ Courses</span>
                                    </div>
                                </div>
                                <a href="javascript:void(0)" className="w-6 h-6 bg-primary-600/10 text-primary-600 dark:text-primary-600 flex justify-center items-center text-lg hover:bg-primary-600/20 rounded">
                                    <i className="ri-arrow-right-s-line"></i>
                                </a>
                            </div>
                            <div className="flex items-center justify-between gap-3 mb-0">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-lg flex-shrink-0 bg-primary-600/10 flex justify-center items-center">
                                        <img src="/assets/images/home-six/category-icon6.png" alt="" className="" />
                                    </div>
                                    <div className="flex-grow-1">
                                        <h6 className="text-base mb-0 font-normal">Logo Design</h6>
                                        <span className="text-sm text-neutral-600 font-normal">40+ Courses</span>
                                    </div>
                                </div>
                                <a href="javascript:void(0)" className="w-6 h-6 bg-primary-600/10 text-primary-600 dark:text-primary-600 flex justify-center items-center text-lg hover:bg-primary-600/20 rounded">
                                    <i className="ri-arrow-right-s-line"></i>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Top Categories Card End */}
                {/* Instructor Card Start */}
                <div className="col-span-12 md:col-span-6 2xl:col-span-4">
                    <div className="card border-0">
                        <div className="card-header">
                            <div className="flex items-center flex-wrap gap-2 justify-between">
                                <h6 className="font-bold text-lg mb-0">Top Instructors</h6>
                                <a href="javascript:void(0)" className="text-primary-600 dark:text-primary-600 hover:text-primary-600 flex items-center gap-1">
                                    View All
                                    <iconify-icon icon="solar:alt-arrow-right-linear" className="icon"></iconify-icon>
                                </a>
                            </div>
                        </div>
                        <div className="card-body">
                            {[1, 2, 3, 4, 5].map((num) => (
                                <div key={num} className={`flex items-center justify-between gap-3 ${num < 5 ? 'mb-6' : num === 5 ? 'mb-6' : ''}`}>
                                    <div className="flex items-center">
                                        <img src={`/assets/images/users/user${num}.png`} alt="" className="w-10 h-10 rounded-full flex-shrink-0 me-3 overflow-hidden" />
                                        <div className="flex-grow-1">
                                            <h6 className="sm:text-base text-xs mb-0 font-medium">{['Dianne Russell', 'Wade Warren', 'Albert Flores', 'Bessie Cooper', 'Arlene McCoy'][num - 1]}</h6>
                                            <span className="text-sm text-neutral-600 font-medium">Agent ID: 36254</span>
                                        </div>
                                    </div>
                                    <div className="">
                                        <div className="flex items-center gap-1.5 mb-1">
                                            {[1,2,3,4,5].map(s => (
                                                <span key={s} className="text-lg text-warning-600 dark:text-warning-600 flex line-height-1"><i className="ri-star-fill"></i></span>
                                            ))}
                                        </div>
                                        <span className="text-primary-light text-sm block text-right">25 Reviews</span>
                                    </div>
                                </div>
                            ))}
                            <div className="flex items-center justify-between gap-3">
                                <div className="flex items-center">
                                    <img src="/assets/images/users/user1.png" alt="" className="w-10 h-10 rounded-full flex-shrink-0 me-3 overflow-hidden" />
                                    <div className="flex-grow-1">
                                        <h6 className="sm:text-base text-xs mb-0 font-medium">Arlene McCoy</h6>
                                        <span className="text-sm text-neutral-600 font-medium">Agent ID: 36254</span>
                                    </div>
                                </div>
                                <div className="">
                                    <div className="flex items-center gap-1.5 mb-1">
                                        {[1,2,3,4,5].map(s => (
                                            <span key={s} className="text-lg text-warning-600 dark:text-warning-600 flex line-height-1"><i className="ri-star-fill"></i></span>
                                        ))}
                                    </div>
                                    <span className="text-primary-light text-sm block text-right">25 Reviews</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Instructor Card End */}
                {/* Student Progress Card Start */}
                <div className="col-span-12 md:col-span-6 2xl:col-span-4">
                    <div className="card border-0 h-full">
                        <div className="card-header">
                            <div className="flex items-center flex-wrap gap-2 justify-between">
                                <h6 className="font-bold text-lg mb-0">Student's Progress</h6>
                                <a href="javascript:void(0)" className="text-primary-600 dark:text-primary-600 hover:text-primary-600 flex items-center gap-1">
                                    View All
                                    <iconify-icon icon="solar:alt-arrow-right-linear" className="icon"></iconify-icon>
                                </a>
                            </div>
                        </div>
                        <div className="card-body">
                            {[
                                { img: 'student-img1.png', name: 'Theresa Webb', course: 'UI/UX Design Course', pct: 33 },
                                { img: 'student-img2.png', name: 'Robert Fox', course: 'Graphic Design Course', pct: 70 },
                                { img: 'student-img3.png', name: 'Guy Hawkins', course: 'Web developer Course', pct: 80 },
                                { img: 'student-img4.png', name: 'Cody Fisher', course: 'UI/UX Design Course', pct: 20 },
                                { img: 'student-img5.png', name: 'Jacob Jones', course: 'UI/UX Design Course', pct: 40 },
                                { img: 'student-img6.png', name: 'Darlene Robertson', course: 'UI/UX Design Course', pct: 24 },
                            ].map((student, idx) => (
                                <div key={idx} className={`flex items-center justify-between gap-3 ${idx < 5 ? 'mb-6' : 'mb-0'}`}>
                                    <div className="flex items-center">
                                        <img src={`/assets/images/home-six/${student.img}`} alt="" className="w-10 h-10 rounded-lg flex-shrink-0 me-3 overflow-hidden" />
                                        <div className="flex-grow-1">
                                            <h6 className="sm:text-base text-xs mb-0 font-medium">{student.name}</h6>
                                            <span className="text-sm text-neutral-600 font-medium">{student.course}</span>
                                        </div>
                                    </div>
                                    <div className="">
                                        <span className="text-primary-light text-sm block text-right">
                                            <svg className="radial-progress" data-percentage={student.pct} viewBox="0 0 80 80">
                                                <circle className="incomplete" cx="40" cy="40" r="35"></circle>
                                                <circle className="complete" cx="40" cy="40" r="35" style={{ strokeDashoffset: 39.58406743523136 }}></circle>
                                                <text className="percentage" x="50%" y="57%" transform="matrix(0, 1, -1, 0, 80, 0)">{student.pct}</text>
                                            </svg>
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                {/* Student Progress Card End */}
                {/* ================== Second Row Cards End ======================= */}
                {/* ================== Third Row Cards Start ======================= */}
                <div className="col-span-12 2xl:col-span-8">
                    <div className="card border-0 h-full">
                        <div className="card-header">
                            <div className="flex items-center flex-wrap gap-2 justify-between">
                                <h6 className="font-bold text-lg mb-0">Courses</h6>
                                <a href="javascript:void(0)" className="text-primary-600 dark:text-primary-600 hover:text-primary-600 flex items-center gap-1">
                                    View All
                                    <iconify-icon icon="solar:alt-arrow-right-linear" className="icon"></iconify-icon>
                                </a>
                            </div>
                        </div>
                        <div className="card-body p-6">
                            <div className="table-responsive scroll-sm">
                                <table className="table bordered-table mb-0">
                                    <thead>
                                        <tr>
                                            <th scope="col">Registered On</th>
                                            <th scope="col">Instructors  </th>
                                            <th scope="col">Users</th>
                                            <th scope="col">Enrolled</th>
                                            <th scope="col">Price </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {[
                                            { instructor: 'Ronald Richards', course: '3d Illustration & Art Design', lessons: '34 Lessons', enrolled: '257' },
                                            { instructor: 'Jerome Bell', course: 'Advanced JavaScript Development', lessons: '20 Lessons', enrolled: '375' },
                                            { instructor: 'Cody Fisher', course: 'Portrait Drawing Fundamentals', lessons: '16 Lessons', enrolled: '220' },
                                            { instructor: 'Floyd Miles', course: 'Advanced App Development', lessons: '25 Lessons', enrolled: '57' },
                                            { instructor: 'Ralph Edwards', course: 'HTML Fundamental Course', lessons: '17 Lessons', enrolled: '27' },
                                        ].map((row, idx) => (
                                            <tr key={idx}>
                                                <td><span className="text-neutral-600">24 Jun 2025</span></td>
                                                <td><span className="text-neutral-600">{row.instructor}</span></td>
                                                <td>
                                                    <div className="text-neutral-600">
                                                        <h6 className="text-base mb-0 font-normal">{row.course}</h6>
                                                        <span className="text-sm font-normal">{row.lessons}</span>
                                                    </div>
                                                </td>
                                                <td><span className="text-neutral-600">{row.enrolled}</span></td>
                                                <td><span className="text-neutral-600">$29.00</span></td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-span-12 2xl:col-span-4">
                    <div className="card border-0 h-full">
                        <div className="card-header">
                            <div className="flex items-center flex-wrap gap-2 justify-between">
                                <h6 className="font-bold text-lg mb-0">Course Activity</h6>
                                <a href="javascript:void(0)" className="text-primary-600 dark:text-primary-600 hover:text-primary-600 flex items-center gap-1">
                                    View All
                                    <iconify-icon icon="solar:alt-arrow-right-linear" className="icon"></iconify-icon>
                                </a>
                            </div>
                        </div>
                        <div className="card-body p-6">
                            <ul className="flex flex-wrap items-center justify-center my-3 gap-3">
                                <li className="flex items-center gap-2">
                                    <span className="w-3 h-3 rounded-full bg-warning-600"></span>
                                    <span className="text-neutral-600 text-sm font-semibold">
                                        Paid Course:
                                        <span className="text-primary-light font-bold">500</span>
                                    </span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="w-3 h-3 rounded-full bg-success-main"></span>
                                    <span className="text-neutral-600 text-sm font-semibold">
                                        Free Course:
                                        <span className="text-primary-light font-bold">300</span>
                                    </span>
                                </li>
                            </ul>
                            <div id="paymentStatusChart" className="margin-16-minus y-value-left"></div>
                        </div>
                    </div>
                </div>
                {/* ================== Third Row Cards End ======================= */}
            </div>
        </>
    );
};

export default Index6;
