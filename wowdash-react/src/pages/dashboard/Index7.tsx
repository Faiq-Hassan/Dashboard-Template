import { useEffect } from 'react';
import { Breadcrumb } from '@/components/Breadcrumb';

const Index7 = () => {
    useEffect(() => {
        // ===================== Average Enrollment Rate Start ===============================
        function createChartTwo(chartId: string, color1: string) {
            var options = {
                series: [{ name: "series2", data: [20000, 45000, 30000, 50000, 32000, 40000, 30000, 42000, 28000, 34000, 38000, 26000] }],
                legend: { show: false },
                chart: { type: "area", width: "100%", height: 240, toolbar: { show: false }, padding: { left: 0, right: 0, top: 0, bottom: 0 } },
                dataLabels: { enabled: false },
                stroke: { curve: "straight", width: 3, colors: [color1], lineCap: "round" },
                grid: { show: true, borderColor: "#D1D5DB", strokeDashArray: 1, position: "back", xaxis: { lines: { show: false } }, yaxis: { lines: { show: true } }, row: { colors: undefined, opacity: 0.5 }, column: { colors: undefined, opacity: 0.5 }, padding: { top: -20, right: 0, bottom: 0, left: 0 } },
                fill: { type: "gradient", colors: [color1], gradient: { shade: "light", type: "vertical", shadeIntensity: 0.5, gradientToColors: [undefined, `${color1}00`], inverseColors: false, opacityFrom: [0.4, 0.4], opacityTo: [0.1, 0.1], stops: [0, 100] } },
                markers: { colors: [color1], strokeWidth: 3, size: 0, hover: { size: 10 } },
                xaxis: { labels: { show: false }, categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], tooltip: { enabled: false } },
                yaxis: { labels: { style: { fontSize: "12px" } } },
                tooltip: { x: { format: "dd/MM/yy HH:mm" } }
            };
            var chart = new (window as any).ApexCharts(document.querySelector(`#${chartId}`), options);
            chart.render();
        }
        createChartTwo("enrollmentChart", "#487FFF");

        // ===================== Delete Table Item ===============================
        const $ = (window as any).jQuery || (window as any).$;
        if ($) {
            $(".remove-btn").on("click", function(this: any) { $(this).closest("tr").addClass("hidden"); });
        }

        // ================================ Area chart ================================
        function createChart(chartId: string, chartColor: string) {
            let currentYear = new Date().getFullYear();
            var options = {
                series: [{ name: "series1", data: [0, 10, 8, 25, 15, 26, 13, 35, 15, 39, 16, 46, 42] }],
                chart: { type: "area", width: 164, height: 72, sparkline: { enabled: true }, toolbar: { show: false }, padding: { left: 0, right: 0, top: 0, bottom: 0 } },
                dataLabels: { enabled: false },
                stroke: { curve: "smooth", width: 2, colors: [chartColor], lineCap: "round" },
                grid: { show: true, borderColor: "transparent", strokeDashArray: 0, position: "back", xaxis: { lines: { show: false } }, yaxis: { lines: { show: false } }, row: { colors: undefined, opacity: 0.5 }, column: { colors: undefined, opacity: 0.5 }, padding: { top: -3, right: 0, bottom: 0, left: 0 } },
                fill: { type: "gradient", colors: [chartColor], gradient: { shade: "light", type: "vertical", shadeIntensity: 0.5, gradientToColors: [`${chartColor}00`], inverseColors: false, opacityFrom: .8, opacityTo: 0.3, stops: [0, 100] } },
                markers: { colors: [chartColor], strokeWidth: 2, size: 0, hover: { size: 8 } },
                xaxis: { labels: { show: false }, categories: [`Jan ${currentYear}`, `Feb ${currentYear}`, `Mar ${currentYear}`, `Apr ${currentYear}`, `May ${currentYear}`, `Jun ${currentYear}`, `Jul ${currentYear}`, `Aug ${currentYear}`, `Sep ${currentYear}`, `Oct ${currentYear}`, `Nov ${currentYear}`, `Dec ${currentYear}`], tooltip: { enabled: false } },
                yaxis: { labels: { show: false } },
                tooltip: { x: { format: "dd/MM/yy HH:mm" } }
            };
            var chart = new (window as any).ApexCharts(document.querySelector(`#${chartId}`), options);
            chart.render();
        }
        createChart("areaChart", "#FF9F29");

        // ================================ Bar chart ================================
        var barOptions = {
            series: [{ name: "Sales", data: [{ x: "Mon", y: 20 }, { x: "Tue", y: 40 }, { x: "Wed", y: 20 }, { x: "Thur", y: 30 }, { x: "Fri", y: 40 }, { x: "Sat", y: 35 }] }],
            chart: { type: "bar", width: 164, height: 80, sparkline: { enabled: true }, toolbar: { show: false } },
            plotOptions: { bar: { borderRadius: 6, horizontal: false, columnWidth: 14 } },
            dataLabels: { enabled: false },
            states: { hover: { filter: { type: "none" } } },
            fill: { type: "gradient", colors: ["#E3E6E9"], gradient: { shade: "light", type: "vertical", shadeIntensity: 0.5, gradientToColors: ["#E3E6E9"], inverseColors: false, opacityFrom: 1, opacityTo: 1, stops: [0, 100] } },
            grid: { show: false, borderColor: "#D1D5DB", strokeDashArray: 1, position: "back" },
            xaxis: { labels: { show: false }, type: "category", categories: ["Mon", "Tue", "Wed", "Thur", "Fri", "Sat"] },
            yaxis: { labels: { show: false, formatter: function(value: number) { return (value / 1000).toFixed(0) + "k"; } } },
            tooltip: { y: { formatter: function(value: number) { return value / 1000 + "k"; } } }
        };
        var barChart = new (window as any).ApexCharts(document.querySelector("#dailyIconBarChart"), barOptions);
        barChart.render();

        // ================================ Follow Btn ================================
        if ($) {
            $(".follow-btn").on("click", function(this: any) {
                if ($(this).text() === "Follow") { $(this).text("Unfollow"); } else { $(this).text("Follow"); }
                $(this).toggleClass("bg-neutral-200 border-neutral-200 text-neutral-900");
            });
        }
    }, []);

    const nftCards = [
        { img: 'nft-img1.png', userImg: 'nft-user-img1.png', title: 'Fantastic Alien' },
        { img: 'nft-img2.png', userImg: 'nft-user-img2.png', title: 'New Figures' },
        { img: 'nft-img3.png', userImg: 'nft-user-img3.png', title: 'New Figures' },
        { img: 'nft-img4.png', userImg: 'nft-user-img4.png', title: 'New Figures' },
    ];

    const renderNftGrid = (cards: typeof nftCards) => (
        <div className="grid grid-cols-1 sm:grid-cols-2 2xl:grid-cols-4 gap-6">
            {cards.map((card, idx) => (
                <div key={idx} className="nft-card bg-white dark:bg-neutral-700 rounded overflow-hidden">
                    <div className="rounded overflow-hidden">
                        <img src={`/assets/images/nft/${card.img}`} alt="" className="w-full h-full object-fit-cover" />
                    </div>
                    <div className="p-2.5">
                        <h6 className="text-base font-bold text-primary-light">{card.title}</h6>
                        <div className="flex items-center gap-2">
                            <img src={`/assets/images/nft/${card.userImg}`} className="w-28-px h-28-px rounded-full object-fit-cover" alt="" />
                            <span className="text-sm text-secondary-light font-medium">Watson Kristin</span>
                        </div>
                        <div className="mt-2.5 flex items-center justify-between gap-2 flex-wrap">
                            <span className="text-sm text-secondary-light font-medium">
                                Price:
                                <span className="text-sm text-primary-light font-semibold">1.44 ETH</span>
                            </span>
                            <span className="text-sm font-semibold text-primary-600">$4,224.96</span>
                        </div>
                        <div className="flex items-center flex-wrap mt-3 gap-2">
                            <a href="javascript:void(0)" className="btn rounded-full border text-neutral-500 border-neutral-500 px-3 py-1.5 hover:bg-neutral-500 hover:text-white flex-grow-1">History</a>
                            <a href="javascript:void(0)" className="btn rounded-full btn-primary-600 px-3 py-1.5 flex-grow-1">Buy Now</a>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );

    const bidItems = [
        { img: 'nft-items-img1.png', offerImg: 'nft-offer-img1.png', name: 'Spanky & Friends' },
        { img: 'nft-items-img2.png', offerImg: 'nft-offer-img2.png', name: 'Nike Air Shoe' },
        { img: 'nft-items-img3.png', offerImg: 'nft-offer-img3.png', name: 'Woman Dresses' },
        { img: 'nft-items-img4.png', offerImg: 'nft-offer-img4.png', name: 'Smart Watch' },
        { img: 'nft-items-img5.png', offerImg: 'nft-offer-img5.png', name: 'Hoodie Rose' },
        { img: 'nft-items-img6.png', offerImg: 'nft-offer-img6.png', name: 'Hoodie Rose' },
        { img: 'nft-items-img2.png', offerImg: 'nft-offer-img7.png', name: 'Hoodie Rose' },
    ];

    const creators = [
        { img: 'creator-img1.png', name: 'Theresa Webb', handle: '@wishon' },
        { img: 'creator-img2.png', name: 'Arlene McCoy', handle: '@nemccoy' },
        { img: 'creator-img3.png', name: 'Kathryn Murphy', handle: '@kathrynmur' },
        { img: 'creator-img4.png', name: 'Marvin McKinney', handle: '@marvinckin' },
        { img: 'creator-img1.png', name: 'Theresa Webb', handle: '@wishon' },
        { img: 'creator-img5.png', name: 'Dianne Russell', handle: '@dinne_r' },
    ];

    return (
        <>
            <Breadcrumb title="Dashboard" subTitle="NFT & Gaming" />

            <div className="gap-6 grid grid-cols-1 2xl:grid-cols-12">
                <div className="col-span-12 2xl:col-span-8">
                    <div className="gap-6 grid grid-cols-1 sm:grid-cols-12">
                        <div className="col-span-12">
                            <div className="nft-promo-card card border-0 rounded-xl overflow-hidden relative z-1 py-6 3xl:px-[76px] 2xl:px-[56px] xl:px-[40px] lg:px-[28px] px-4">
                                <img src="/assets/images/nft/nft-gradient-bg.png" className="absolute start-0 top-0 w-full h-full z-[1]" alt="" />
                                <div className="nft-promo-card__inner flex 3xl:gap-[80px] 2xl:gap-[48px] xl:gap-[32px] lg:gap-6 gap-4 items-center relative z-[1]">
                                    <div className="nft-promo-card__thumb w-full">
                                        <img src="/assets/images/nft/nf-card-img.png" alt="" className="w-full h-full object-fit-cover" />
                                    </div>
                                    <div className="flex-grow-1">
                                        <h4 className="mb-4 text-white">Discover The Largest  NFTs Marketplace</h4>
                                        <p className="text-white text-base">The largest NFT (Non-Fungible Token) marketplace is OpenSea. Established in 2017, OpenSea has grown to become the leading platform for buying, selling, and trading digital assets,</p>
                                        <div className="flex items-center flex-wrap mt-6 gap-4">
                                            <a href="javascript:void(0)" className="btn rounded-full border br-white text-white px-[32px] py-[11px] hover:bg-white hover:text-neutral-900">Explore</a>
                                            <a href="javascript:void(0)" className="btn rounded-full btn-primary-600 px-[28px] py-[11px]">Create Now</a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-span-12">
                            <h6 className="mb-4">Trending Bids</h6>
                            <div className="gap-6 grid grid-cols-1 sm:grid-cols-12">
                                {[
                                    { count: '24,000', label: 'Artworks', pct: '+168.001%', color: 'success', bg: 'bg-gradient-start-3', arrow: 'ri-arrow-up-line' },
                                    { count: '82,000', label: 'Auction', pct: '+168.001%', color: 'danger', bg: 'bg-gradient-start-5', arrow: 'ri-arrow-down-line' },
                                    { count: '800', label: 'Creators', pct: '+168.001%', color: 'success', bg: 'bg-gradient-start-2', arrow: 'ri-arrow-up-line' },
                                ].map((widget, idx) => (
                                    <div key={idx} className="col-span-12 sm:col-span-6 lg:col-span-4">
                                        <div className={`card border-0 px-6 py-4 shadow-none rounded-xl h-full ${widget.bg}`}>
                                            <div className="card-body p-0">
                                                <div className="flex flex-wrap items-center justify-between gap-1">
                                                    <div className="flex items-center flex-wrap gap-4">
                                                        <span className="w-10 h-10 bg-primary-600 flex-shrink-0 text-white flex justify-center items-center rounded-full h6 mb-0">
                                                            <iconify-icon icon="flowbite:users-group-solid" className="icon"></iconify-icon>
                                                        </span>
                                                        <div className="flex-grow-1">
                                                            <h6 className="font-semibold mb-0">{widget.count}</h6>
                                                            <span className="font-medium text-secondary-light text-base">{widget.label}</span>
                                                            <p className="text-sm mb-0 flex items-center flex-wrap gap-3 mt-3">
                                                                <span className={`bg-${widget.color}-focus px-1.5 py-0.5 rounded-sm font-medium text-${widget.color}-600 dark:text-${widget.color}-600 text-sm flex items-center gap-2`}>
                                                                    {widget.pct}
                                                                    <i className={widget.arrow}></i>
                                                                </span> This week
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="col-span-12">
                            <div className="mb-4 mt-8 flex flex-wrap justify-between gap-4">
                                <h6 className="mb-0">Trending NFTs</h6>
                                <ul className="style-pill-button flex flex-wrap -mb-px text-sm font-medium text-center" id="default-tab" data-tabs-toggle="#default-tab-content" role="tablist">
                                    {['All', 'Art', 'Music', 'Utility', 'Fashion'].map((tab, idx) => (
                                        <li key={idx} className="border-0 me-2" role="presentation">
                                            <button className="font-semibold rounded-full px-5 py-1.5 border border-neutral-300 text-neutral-900 dark:border-neutral-300 dark:text-white hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300" id={`${tab.toLowerCase()}-tab`} data-tabs-target={`#${tab.toLowerCase()}`} type="button" role="tab" aria-controls={tab.toLowerCase()} aria-selected="false">{tab}</button>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div id="default-tab-content">
                                {['all', 'art', 'music', 'utility', 'fashion'].map((tabId) => (
                                    <div key={tabId} className="hidden p-4 rounded-lg bg-gray-50 dark:bg-gray-800" id={tabId} role="tabpanel" aria-labelledby={`${tabId}-tab`}>
                                        {renderNftGrid(nftCards)}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="col-span-12">
                            <div className="card border-0 h-full">
                                <div className="card-body p-6">
                                    <div className="flex items-center flex-wrap gap-2 justify-between mb-5">
                                        <h6 className="font-bold text-lg mb-0">Recent Bid</h6>
                                        <select className="form-select form-select-sm w-auto bg-white dark:bg-neutral-700 border text-secondary-light rounded-full">
                                            <option>All Items </option>
                                            <option>New Item</option>
                                            <option>Trending Item</option>
                                            <option>Old Item</option>
                                        </select>
                                    </div>
                                    <div className="table-responsive scroll-sm">
                                        <div className="table-responsive scroll-sm">
                                            <table className="table bordered-table sm-table mb-0">
                                                <thead>
                                                    <tr>
                                                        <th scope="col">Items </th>
                                                        <th scope="col">Price</th>
                                                        <th scope="col">Your Offer  </th>
                                                        <th scope="col">Recent Offer</th>
                                                        <th scope="col">Time Left</th>
                                                        <th scope="col" className="text-center">Action</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {bidItems.map((item, idx) => (
                                                        <tr key={idx}>
                                                            <td>
                                                                <div className="flex items-center">
                                                                    <img src={`/assets/images/nft/${item.img}`} alt="" className="flex-shrink-0 w-10 h-10 rounded-full me-3" />
                                                                    <div className="flex-grow-1">
                                                                        <h6 className="text-base mb-0 font-semibold">{item.name}</h6>
                                                                        <span className="text-sm text-secondary-light font-normal">Owned by ABC</span>
                                                                    </div>
                                                                </div>
                                                            </td>
                                                            <td>1.44 ETH</td>
                                                            <td>3.053 ETH</td>
                                                            <td>
                                                                <div className="flex items-center">
                                                                    <img src={`/assets/images/nft/${item.offerImg}`} alt="" className="flex-shrink-0 w-10 h-10 rounded-full me-3" />
                                                                    <div className="flex-grow-1">
                                                                        <h6 className="text-base mb-0 font-semibold text-primary-light">1.44.00 ETH</h6>
                                                                    </div>
                                                                </div>
                                                            </td>
                                                            <td>2h 5m 40s</td>
                                                            <td>
                                                                <div className="d-inline-flex items-center gap-3">
                                                                    <button type="button" className="text-xl text-success-600"><i className="ri-edit-line"></i></button>
                                                                    <button type="button" className="text-xl text-danger-600 remove-btn"><i className="ri-delete-bin-6-line"></i></button>
                                                                </div>
                                                            </td>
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
                </div>

                <div className="col-span-12 2xl:col-span-4">
                    <div className="gap-6 grid grid-cols-1 sm:grid-cols-12">
                        <div className="col-span-12 md:col-span-6 2xl:col-span-12">
                            <div className="card border-0 h-full">
                                <div className="card-header border-bottom flex items-center flex-wrap gap-2 justify-between">
                                    <h6 className="font-bold text-lg mb-0">ETH Price</h6>
                                    <select className="form-select form-select-sm w-auto bg-white dark:bg-neutral-700 border text-secondary-light rounded-full">
                                        <option>November </option>
                                        <option>December</option>
                                        <option>January</option>
                                        <option>February</option>
                                        <option>March</option>
                                        <option>April</option>
                                        <option>May</option>
                                        <option>June</option>
                                        <option>July</option>
                                        <option>August</option>
                                        <option>September</option>
                                    </select>
                                </div>
                                <div className="card-body">
                                    <div id="enrollmentChart" className="apexcharts-tooltip-style-1 yaxies-more"></div>
                                </div>
                            </div>
                        </div>
                        <div className="col-span-12 md:col-span-6 2xl:col-span-12">
                            <div className="card border-0 h-full">
                                <div className="card-header border-bottom flex items-center flex-wrap gap-2 justify-between">
                                    <h6 className="font-bold text-lg mb-0">Statistics</h6>
                                    <a href="javascript:void(0)" className="text-primary-600 hover:text-primary-700 flex items-center gap-1">
                                        View All
                                        <iconify-icon icon="solar:alt-arrow-right-linear" className="icon"></iconify-icon>
                                    </a>
                                </div>
                                <div className="card-body">
                                    <div className="flex items-center gap-1 justify-between mb-[44px]">
                                        <div>
                                            <h5 className="font-semibold mb-3">145</h5>
                                            <span className="text-secondary-light font-normal text-xl">Total Art Sold</span>
                                        </div>
                                        <div id="dailyIconBarChart"></div>
                                    </div>
                                    <div className="flex items-center gap-1 justify-between">
                                        <div>
                                            <h5 className="font-semibold mb-3">750 ETH</h5>
                                            <span className="text-secondary-light font-normal text-xl">Total Earnings</span>
                                        </div>
                                        <div id="areaChart"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-span-12 md:col-span-6 2xl:col-span-12">
                            <div className="card border-0 h-full">
                                <div className="card-header border-bottom flex items-center flex-wrap gap-2 justify-between">
                                    <h6 className="font-bold text-lg mb-0">Featured Creators</h6>
                                    <a href="javascript:void(0)" className="text-primary-600 hover:text-primary-700 flex items-center gap-1">
                                        View All
                                        <iconify-icon icon="solar:alt-arrow-right-linear" className="icon"></iconify-icon>
                                    </a>
                                </div>
                                <div className="card-body">
                                    <div className="flex items-center justify-between gap-2 flex-wrap">
                                        <div className="flex items-center">
                                            <img src="/assets/images/nft/nft-items-img1.png" alt="" className="flex-shrink-0 w-10 h-10 rounded-full me-3" />
                                            <div className="flex-grow-1">
                                                <h6 className="text-base mb-0 font-semibold">Theresa Webb</h6>
                                                <span className="text-sm text-secondary-light font-normal">Owned by ABC</span>
                                            </div>
                                        </div>
                                        <button type="button" className="btn btn-outline-primary-600 px-6 rounded-full follow-btn">Follow</button>
                                    </div>
                                    <div className="mt-6">
                                        <div className="grid grid-cols-2 gap-6">
                                            {[
                                                { img: 'featured-creator1.png', title: 'New Figures' },
                                                { img: 'featured-creator2.png', title: 'Abstrac Girl' },
                                            ].map((fc, idx) => (
                                                <div key={idx} className="nft-card bg-white dark:bg-neutral-700 rounded overflow-hidden shadow-4">
                                                    <div className="rounded overflow-hidden">
                                                        <img src={`/assets/images/nft/${fc.img}`} alt="" className="w-full h-full object-fit-cover" />
                                                    </div>
                                                    <div className="p-3">
                                                        <h6 className="text-base font-bold text-primary-light mb-3">{fc.title}</h6>
                                                        <div className="flex items-center gap-2">
                                                            <img src="/assets/images/nft/bitcoin.png" className="w-28-px h-28-px rounded-full object-fit-cover" alt="" />
                                                            <span className="text-sm text-secondary-light font-medium">0.10 BTC</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-span-12 md:col-span-6 2xl:col-span-12">
                            <div className="card border-0 h-full">
                                <div className="card-header border-bottom flex items-center flex-wrap gap-2 justify-between">
                                    <h6 className="font-bold text-lg mb-0">Featured Creators</h6>
                                    <a href="javascript:void(0)" className="text-primary-600 hover:text-primary-700 flex items-center gap-1">
                                        View All
                                        <iconify-icon icon="solar:alt-arrow-right-linear" className="icon"></iconify-icon>
                                    </a>
                                </div>
                                <div className="card-body pt-6">
                                    {creators.map((creator, idx) => (
                                        <div key={idx} className={`flex items-center justify-between gap-2 flex-wrap ${idx < creators.length - 1 ? 'mb-[32px]' : 'mb-0'}`}>
                                            <div className="flex items-center">
                                                <img src={`/assets/images/nft/${creator.img}`} alt="" className="flex-shrink-0 w-10 h-10 rounded-full me-3" />
                                                <div className="flex-grow-1">
                                                    <h6 className="text-base mb-0 font-semibold">{creator.name}</h6>
                                                    <span className="text-sm text-secondary-light font-normal">{creator.handle}</span>
                                                </div>
                                            </div>
                                            <button type="button" className="btn bg-primary-600 border-primary-600 text-white px-6 rounded-full follow-btn transition-2">Follow</button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </>
    );
};

export default Index7;
