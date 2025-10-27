// Enhanced mock data for the sales dashboard with yearly data and revenue breakdown
const mockData = {
    currentYear: 2023,
    totalSales: 1250000,
    totalRevenue: 980000,
    totalCustomers: 342,
    successfulDeals: 34,
    monthlyGoals: {
        sales: 1500000,
        customers: 50,
        deals: 40
    },
    
    yearlyData: {
        2020: {
            totalSales: 850000,
            totalRevenue: 680000,
            totalCustomers: 245,
            successfulDeals: 22,
            monthlyGoals: { sales: 1000000, customers: 35, deals: 30 }
        },
        2021: {
            totalSales: 950000,
            totalRevenue: 760000,
            totalCustomers: 278,
            successfulDeals: 25,
            monthlyGoals: { sales: 1100000, customers: 40, deals: 32 }
        },
        2022: {
            totalSales: 1100000,
            totalRevenue: 880000,
            totalCustomers: 315,
            successfulDeals: 29,
            monthlyGoals: { sales: 1300000, customers: 45, deals: 35 }
        },
        2023: {
            totalSales: 1250000,
            totalRevenue: 980000,
            totalCustomers: 342,
            successfulDeals: 34,
            monthlyGoals: { sales: 1500000, customers: 50, deals: 40 }
        },
        2024: {
            totalSales: 1400000,
            totalRevenue: 1120000,
            totalCustomers: 380,
            successfulDeals: 38,
            monthlyGoals: { sales: 1650000, customers: 55, deals: 45 }
        },
        2025: {
            totalSales: 1600000,
            totalRevenue: 1280000,
            totalCustomers: 420,
            successfulDeals: 42,
            monthlyGoals: { sales: 1800000, customers: 60, deals: 50 }
        }
    },

    revenueBreakdown: {
        2020: {
            total: 680000,
            categories: {
                product: 408000,
                service: 136000,
                maintenance: 81600,
                contract: 54400
            },
            monthlyAverage: 56667,
            highestMonth: { month: 'ديسمبر', revenue: 110000 }
        },
        2021: {
            total: 760000,
            categories: {
                product: 456000,
                service: 152000,
                maintenance: 91200,
                contract: 60800
            },
            monthlyAverage: 63333,
            highestMonth: { month: 'ديسمبر', revenue: 115000 }
        },
        2022: {
            total: 880000,
            categories: {
                product: 528000,
                service: 176000,
                maintenance: 105600,
                contract: 70400
            },
            monthlyAverage: 73333,
            highestMonth: { month: 'ديسمبر', revenue: 125000 }
        },
        2023: {
            total: 980000,
            categories: {
                product: 588000,
                service: 196000,
                maintenance: 117600,
                contract: 78400
            },
            monthlyAverage: 81667,
            highestMonth: { month: 'ديسمبر', revenue: 135000 }
        },
        2024: {
            total: 1120000,
            categories: {
                product: 672000,
                service: 224000,
                maintenance: 134400,
                contract: 89600
            },
            monthlyAverage: 93333,
            highestMonth: { month: 'ديسمبر', revenue: 145000 }
        },
        2025: {
            total: 1280000,
            categories: {
                product: 768000,
                service: 256000,
                maintenance: 153600,
                contract: 102400
            },
            monthlyAverage: 106667,
            highestMonth: { month: 'ديسمبر', revenue: 155000 }
        }
    },
    
    annualResults: {
        2020: [
            { month: 'يناير', revenue: 55000, costs: 45000 },
            { month: 'فبراير', revenue: 60000, costs: 48000 },
            { month: 'مارس', revenue: 65000, costs: 52000 },
            { month: 'أبريل', revenue: 70000, costs: 55000 },
            { month: 'مايو', revenue: 75000, costs: 58000 },
            { month: 'يونيو', revenue: 80000, costs: 62000 },
            { month: 'يوليو', revenue: 85000, costs: 65000 },
            { month: 'أغسطس', revenue: 90000, costs: 68000 },
            { month: 'سبتمبر', revenue: 95000, costs: 72000 },
            { month: 'أكتوبر', revenue: 100000, costs: 75000 },
            { month: 'نوفمبر', revenue: 105000, costs: 78000 },
            { month: 'ديسمبر', revenue: 110000, costs: 82000 }
        ],
        2021: [
            { month: 'يناير', revenue: 60000, costs: 48000 },
            { month: 'فبراير', revenue: 65000, costs: 52000 },
            { month: 'مارس', revenue: 70000, costs: 55000 },
            { month: 'أبريل', revenue: 75000, costs: 58000 },
            { month: 'مايو', revenue: 80000, costs: 62000 },
            { month: 'يونيو', revenue: 85000, costs: 65000 },
            { month: 'يوليو', revenue: 90000, costs: 68000 },
            { month: 'أغسطس', revenue: 95000, costs: 72000 },
            { month: 'سبتمبر', revenue: 100000, costs: 75000 },
            { month: 'أكتوبر', revenue: 105000, costs: 78000 },
            { month: 'نوفمبر', revenue: 110000, costs: 82000 },
            { month: 'ديسمبر', revenue: 115000, costs: 85000 }
        ],
        2022: [
            { month: 'يناير', revenue: 70000, costs: 55000 },
            { month: 'فبراير', revenue: 75000, costs: 58000 },
            { month: 'مارس', revenue: 80000, costs: 62000 },
            { month: 'أبريل', revenue: 85000, costs: 65000 },
            { month: 'مايو', revenue: 90000, costs: 68000 },
            { month: 'يونيو', revenue: 95000, costs: 72000 },
            { month: 'يوليو', revenue: 100000, costs: 75000 },
            { month: 'أغسطس', revenue: 105000, costs: 78000 },
            { month: 'سبتمبر', revenue: 110000, costs: 82000 },
            { month: 'أكتوبر', revenue: 115000, costs: 85000 },
            { month: 'نوفمبر', revenue: 120000, costs: 88000 },
            { month: 'ديسمبر', revenue: 125000, costs: 92000 }
        ],
        2023: [
            { month: 'يناير', revenue: 80000, costs: 62000 },
            { month: 'فبراير', revenue: 85000, costs: 65000 },
            { month: 'مارس', revenue: 90000, costs: 68000 },
            { month: 'أبريل', revenue: 95000, costs: 72000 },
            { month: 'مايو', revenue: 100000, costs: 75000 },
            { month: 'يونيو', revenue: 105000, costs: 78000 },
            { month: 'يوليو', revenue: 110000, costs: 82000 },
            { month: 'أغسطس', revenue: 115000, costs: 85000 },
            { month: 'سبتمبر', revenue: 120000, costs: 88000 },
            { month: 'أكتوبر', revenue: 125000, costs: 92000 },
            { month: 'نوفمبر', revenue: 130000, costs: 95000 },
            { month: 'ديسمبر', revenue: 135000, costs: 98000 }
        ],
        2024: [
            { month: 'يناير', revenue: 90000, costs: 68000 },
            { month: 'فبراير', revenue: 95000, costs: 72000 },
            { month: 'مارس', revenue: 100000, costs: 75000 },
            { month: 'أبريل', revenue: 105000, costs: 78000 },
            { month: 'مايو', revenue: 110000, costs: 82000 },
            { month: 'يونيو', revenue: 115000, costs: 85000 },
            { month: 'يوليو', revenue: 120000, costs: 88000 },
            { month: 'أغسطس', revenue: 125000, costs: 92000 },
            { month: 'سبتمبر', revenue: 130000, costs: 95000 },
            { month: 'أكتوبر', revenue: 135000, costs: 98000 },
            { month: 'نوفمبر', revenue: 140000, costs: 102000 },
            { month: 'ديسمبر', revenue: 145000, costs: 105000 }
        ],
        2025: [
            { month: 'يناير', revenue: 100000, costs: 75000 },
            { month: 'فبراير', revenue: 105000, costs: 78000 },
            { month: 'مارس', revenue: 110000, costs: 82000 },
            { month: 'أبريل', revenue: 115000, costs: 85000 },
            { month: 'مايو', revenue: 120000, costs: 88000 },
            { month: 'يونيو', revenue: 125000, costs: 92000 },
            { month: 'يوليو', revenue: 130000, costs: 95000 },
            { month: 'أغسطس', revenue: 135000, costs: 98000 },
            { month: 'سبتمبر', revenue: 140000, costs: 102000 },
            { month: 'أكتوبر', revenue: 145000, costs: 105000 },
            { month: 'نوفمبر', revenue: 150000, costs: 108000 },
            { month: 'ديسمبر', revenue: 155000, costs: 112000 }
        ]
    },
    
    monthlySales: [85000, 92000, 78000, 110000, 105000, 125000, 132000, 128000, 140000, 135000, 148000, 160000],
    monthlyRevenue: [68000, 74000, 62000, 88000, 84000, 100000, 105600, 102400, 112000, 108000, 118400, 128000],
    
    regions: [
        { name: 'الجزائر العاصمة', sales: 320000, growth: 12 },
        { name: 'وهران', sales: 280000, growth: 8 },
        { name: 'قسنطينة', sales: 195000, growth: 15 },
        { name: 'عنابة', sales: 185000, growth: 5 },
        { name: 'بليدة', sales: 150000, growth: 10 },
        { name: 'باتنة', sales: 120000, growth: 7 }
    ],
    
    topProducts: [
        { name: 'منتج أ', sales: 245000, growth: 15 },
        { name: 'منتج ب', sales: 198000, growth: 8 },
        { name: 'منتج ج', sales: 176000, growth: 12 },
        { name: 'منتج د', sales: 152000, growth: -2 },
        { name: 'منتج ه', sales: 128000, growth: 5 }
    ],
    
    teamMembers: [
        { name: 'عبد الرحمان الفائز', role: 'مدير مبيعات', performance: 95, avatar: 'ع' },
        { name: 'بولحبال عبد الرحيم', role: 'منسق مبيعات', performance: 87, avatar: 'ب' },
        { name: 'شلوش سفيان', role: 'مندوب مبيعات', performance: 92, avatar: 'ش' },
        { name: 'محمد الفاتح', role: 'مندوب مبيعات', performance: 78, avatar: 'م' }
    ],
    
    topCustomers: [
        { name: 'شركة التقنية المتطورة', amount: 245000, orders: 12, avatar: 'ت' },
        { name: 'مؤسسة البناء الحديث', amount: 198000, orders: 8, avatar: 'ب' },
        { name: 'شركة الأغذية المتحدة', amount: 176000, orders: 15, avatar: 'أ' },
        { name: 'مجموعة التجارة الدولية', amount: 152000, orders: 6, avatar: 'ج' },
        { name: 'مصنع الالكترونيات', amount: 128000, orders: 9, avatar: 'ا' }
    ],
    
    recentOrders: [
        { id: 'ORD-001', customer: 'محمد أحمد', date: '2023-10-15', amount: 45000, status: 'completed', items: 5 },
        { id: 'ORD-002', customer: 'فاطمة الزهراء', date: '2023-10-14', amount: 32000, status: 'pending', items: 3 },
        { id: 'ORD-003', customer: 'يوسف خالد', date: '2023-10-13', amount: 78000, status: 'completed', items: 8 },
        { id: 'ORD-004', customer: 'سميرة علي', date: '2023-10-12', amount: 21000, status: 'cancelled', items: 2 },
        { id: 'ORD-005', customer: 'عبد الرحمن', date: '2023-10-11', amount: 56000, status: 'completed', items: 6 },
        { id: 'ORD-006', customer: 'نور الهدى', date: '2023-10-10', amount: 43000, status: 'pending', items: 4 },
        { id: 'ORD-007', customer: 'بشير مصطفى', date: '2023-10-09', amount: 67000, status: 'completed', items: 7 },
        { id: 'ORD-008', customer: 'هناء كمال', date: '2023-10-08', amount: 29000, status: 'completed', items: 3 }
    ],

    performanceComparison: [
        { indicator: 'إجمالي المبيعات', actual: 1250000, expected: 1500000, unit: 'د.ج' },
        { indicator: 'إجمالي الإيرادات', actual: 980000, expected: 1200000, unit: 'د.ج' },
        { indicator: 'عدد العملاء الجدد', actual: 34, expected: 50, unit: 'عميل' },
        { indicator: 'الصفقات الناجحة', actual: 34, expected: 40, unit: 'صفقة' },
        { indicator: 'متوسط قيمة الطلب', actual: 45200, expected: 50000, unit: 'د.ج' },
        { indicator: 'معدل نمو المبيعات', actual: 12.5, expected: 15, unit: '%' },
        { indicator: 'معدل الاحتفاظ بالعملاء', actual: 88, expected: 85, unit: '%' },
        { indicator: 'كفاءة فريق المبيعات', actual: 82, expected: 80, unit: '%' }
    ],
    
    marketCoverage: {
        overall: 72,
        products: [
            { name: 'المنتج أ - معدات مكتبية', coverage: 88 },
            { name: 'المنتج ب - مواد بناء', coverage: 76 },
            { name: 'المنتج ج - أجهزة إلكترونية', coverage: 65 },
            { name: 'المنتج د - مواد غذائية', coverage: 92 }
        ]
    },
    
    notifications: [
        { id: 1, title: 'طلب جديد', message: 'تم استلام طلب جديد من العميل محمد أحمد بقيمة 45,000 د.ج', time: 'منذ 5 دقائق', unread: true },
        { id: 2, title: 'تحقيق الهدف', message: 'تم تحقيق 75% من هدف المبيعات الشهري', time: 'منذ ساعة', unread: true },
        { id: 3, title: 'تقرير الأداء', message: 'تقرير أداء فريق المبيعات جاهز للمراجعة', time: 'منذ 3 ساعات', unread: true },
        { id: 4, title: 'عملاء جدد', message: 'تم إضافة 5 عملاء جدد هذا الأسبوع', time: 'منذ يوم', unread: false }
    ]
};

// Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('ar-DZ', {
        style: 'decimal',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount) + ' د.ج';
}

// Global variables
let currentYear = 2023;
let currentPeriod = 'monthly';

// Initialize dashboard
document.addEventListener('DOMContentLoaded', function() {
    initRevenueBreakdown();
    initMarketCoverage();
    initStatsCards();
    initGoalsSection();
    initTeamMembers();
    initTopCustomers();
    initOrdersTable();
    initNotifications();
    initPerformanceComparison();
    initCharts();
    setupEventListeners();
    simulateRealTimeUpdates();
});

// Initialize revenue breakdown
function initRevenueBreakdown() {
    const revenueData = mockData.revenueBreakdown[currentYear];
    
    const totalRevenueEl = document.getElementById('totalRevenueValue');
    if (totalRevenueEl) {
        totalRevenueEl.textContent = formatCurrency(revenueData.total);
    }
    
    const total = revenueData.total;
    const categories = revenueData.categories;
    
    // Update categories
    updateRevenueCategory('product', categories.product, total);
    updateRevenueCategory('service', categories.service, total);
    updateRevenueCategory('maintenance', categories.maintenance, total);
    updateRevenueCategory('contract', categories.contract, total);
    
    // Update stats
    const avgMonthlyEl = document.getElementById('avgMonthlyRevenue');
    if (avgMonthlyEl) avgMonthlyEl.textContent = formatCurrency(revenueData.monthlyAverage);
    
    const highestMonthEl = document.getElementById('highestRevenueMonth');
    if (highestMonthEl) highestMonthEl.textContent = revenueData.highestMonth.month;
    
    const targetEl = document.getElementById('revenueTargetAchievement');
    if (targetEl) targetEl.textContent = '82%';
    
    initRevenueChart(revenueData);
}

// Helper function to update revenue categories
function updateRevenueCategory(type, amount, total) {
    const percentage = (amount / total * 100).toFixed(1);
    
    const amountEl = document.getElementById(type + 'Revenue');
    if (amountEl) amountEl.textContent = formatCurrency(amount);
    
    const percentEl = document.getElementById(type + 'Percentage');
    if (percentEl) percentEl.textContent = percentage + '%';
    
    const fillEl = document.querySelector('.revenue-fill.' + type);
    if (fillEl) fillEl.style.width = percentage + '%';
}

// Initialize revenue chart
function initRevenueChart(revenueData) {
    const canvas = document.getElementById('revenueChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    // Destroy previous chart
    if (window.revenueChart && typeof window.revenueChart.destroy === 'function') {
        window.revenueChart.destroy();
    }
    
    const categories = revenueData.categories;
    const total = revenueData.total;
    
    window.revenueChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: [
                `مبيعات المنتجات (${(categories.product/total*100).toFixed(1)}%)`,
                `الخدمات (${(categories.service/total*100).toFixed(1)}%)`,
                `الصيانة (${(categories.maintenance/total*100).toFixed(1)}%)`,
                `العقود (${(categories.contract/total*100).toFixed(1)}%)`
            ],
            datasets: [{
                data: [categories.product, categories.service, categories.maintenance, categories.contract],
                backgroundColor: ['rgba(52, 152, 219, 0.8)', 'rgba(46, 204, 113, 0.8)', 'rgba(243, 156, 18, 0.8)', 'rgba(155, 89, 182, 0.8)'],
                borderColor: ['rgba(52, 152, 219, 1)', 'rgba(46, 204, 113, 1)', 'rgba(243, 156, 18, 1)', 'rgba(155, 89, 182, 1)'],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '60%',
            plugins: {
                legend: { position: 'bottom', labels: { font: { family: 'Segoe UI', size: 11 }, padding: 15 } },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const value = context.raw;
                            const percentage = (value / total * 100).toFixed(1);
                            return `${context.label}: ${formatCurrency(value)} (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });
}

// Initialize market coverage
function initMarketCoverage() {
    const coverage = mockData.marketCoverage.overall;
    
    const coverageValueEl = document.querySelector('.coverage-value');
    if (coverageValueEl) {
        coverageValueEl.textContent = `${coverage}% من إجمالي الطلب`;
    }
    
    const statValueEl = document.querySelector('.stat-value');
    if (statValueEl) {
        statValueEl.textContent = `${coverage}%`;
    }
    
    const canvas = document.getElementById('coverageChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    if (window.coverageChart && typeof window.coverageChart.destroy === 'function') {
        window.coverageChart.destroy();
    }
    
    window.coverageChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['التغطية المحققة', 'الطلب غير المغطى'],
            datasets: [{
                data: [coverage, 100 - coverage],
                backgroundColor: ['rgba(26, 188, 156, 0.8)', 'rgba(236, 240, 241, 0.8)'],
                borderColor: ['rgba(26, 188, 156, 1)', 'rgba(189, 195, 199, 1)'],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '70%',
            plugins: {
                legend: { position: 'bottom', labels: { font: { family: 'Segoe UI' } } },
                tooltip: { callbacks: { label: function(context) { return `${context.label}: ${context.raw}%`; } } }
            }
        }
    });
}

// Update data based on year
function updateData() {
    const yearData = mockData.yearlyData[currentYear];
    const previousYearData = mockData.yearlyData[currentYear - 1];
    
    if (!yearData || !previousYearData) return;
    
    // Calculate changes
    const salesChange = ((yearData.totalSales - previousYearData.totalSales) / previousYearData.totalSales * 100).toFixed(1);
    const revenueChange = ((yearData.totalRevenue - previousYearData.totalRevenue) / previousYearData.totalRevenue * 100).toFixed(1);
    const customersChange = ((yearData.totalCustomers - previousYearData.totalCustomers) / previousYearData.totalCustomers * 100).toFixed(1);
    const dealsChange = ((yearData.successfulDeals - previousYearData.successfulDeals) / previousYearData.successfulDeals * 100).toFixed(1);
    
    // Update stats
    safeSetText('totalSales', formatCurrency(yearData.totalSales));
    safeSetText('totalRevenue', formatCurrency(yearData.totalRevenue));
    safeSetText('totalCustomers', yearData.totalCustomers.toLocaleString('ar-DZ'));
    safeSetText('successfulDeals', yearData.successfulDeals.toLocaleString('ar-DZ'));
    
    // Update changes
    safeSetText('salesChange', `+${salesChange}%`);
    safeSetText('revenueChange', `+${revenueChange}%`);
    safeSetText('customersChange', `+${customersChange}%`);
    safeSetText('dealsChange', `+${dealsChange}%`);
    
    // Update goals
    safeSetText('salesGoal', formatCurrency(yearData.monthlyGoals.sales));
    safeSetText('customersGoal', `${yearData.monthlyGoals.customers} عميل`);
    safeSetText('dealsGoal', `${yearData.monthlyGoals.deals} صفقة`);
    
    // Update progress
    updateProgress('sales', yearData.totalSales, yearData.monthlyGoals.sales);
    updateProgress('revenue', yearData.totalRevenue, yearData.monthlyGoals.sales);
    updateProgress('customers', yearData.totalCustomers, yearData.monthlyGoals.customers);
    updateProgress('deals', yearData.successfulDeals, yearData.monthlyGoals.deals);
    
    // Update indicators
    safeSetText('salesGrowth', `+${salesChange}%`);
    safeSetText('customerRetention', '88%');
    safeSetText('avgOrderValue', formatCurrency(Math.round(yearData.totalSales / yearData.totalCustomers)));
    safeSetText('teamEfficiency', '82%');
    
    initRevenueBreakdown();
}

// Helper functions
function safeSetText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
}

function updateProgress(type, actual, target) {
    const progress = (actual / target) * 100;
    const progressEl = document.getElementById(type + 'Progress');
    const textEl = document.getElementById(type + 'ProgressText');
    
    if (progressEl) progressEl.style.width = Math.min(progress, 100) + '%';
    if (textEl) textEl.textContent = Math.round(progress) + '% من الهدف';
}

// Initialize annual results
function initAnnualResults(year) {
    const results = mockData.annualResults[year];
    const tableBody = document.getElementById('annualResultsBody');
    
    if (!tableBody || !results) return;
    
    tableBody.innerHTML = '';
    
    let totalRevenue = 0;
    let totalCosts = 0;
    
    results.forEach(monthData => {
        const netResult = monthData.revenue - monthData.costs;
        const profitRate = (netResult / monthData.revenue) * 100;
        
        totalRevenue += monthData.revenue;
        totalCosts += monthData.costs;
        
        let statusClass = 'poor', statusText = 'ضعيف';
        if (profitRate >= 20) { statusClass = 'excellent'; statusText = 'ممتاز'; }
        else if (profitRate >= 15) { statusClass = 'good'; statusText = 'جيد'; }
        else if (profitRate >= 10) { statusClass = 'average'; statusText = 'متوسط'; }
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${monthData.month}</td>
            <td>${formatCurrency(monthData.revenue)}</td>
            <td>${formatCurrency(monthData.costs)}</td>
            <td class="${netResult >= 0 ? 'positive' : 'negative'}">${formatCurrency(netResult)}</td>
            <td class="${profitRate >= 0 ? 'positive' : 'negative'}">${profitRate.toFixed(1)}%</td>
            <td><span class="status ${statusClass}">${statusText}</span></td>
        `;
        tableBody.appendChild(row);
    });
    
    const totalNetResult = totalRevenue - totalCosts;
    const totalProfitRate = (totalNetResult / totalRevenue) * 100;
    
    safeSetText('totalAnnualRevenue', formatCurrency(totalRevenue));
    safeSetText('totalCosts', formatCurrency(totalCosts));
    safeSetText('netResult', formatCurrency(totalNetResult));
    safeSetText('profitRate', totalProfitRate.toFixed(1) + '%');
    
    let yearStatus = '<span class="status poor">سنة ضعيفة</span>';
    if (totalProfitRate >= 18) yearStatus = '<span class="status excellent">سنة ممتازة</span>';
    else if (totalProfitRate >= 15) yearStatus = '<span class="status good">سنة جيدة</span>';
    else if (totalProfitRate >= 12) yearStatus = '<span class="status average">سنة متوسطة</span>';
    
    const yearStatusEl = document.getElementById('yearStatus');
    if (yearStatusEl) yearStatusEl.innerHTML = yearStatus;
    
    safeSetText('selectedYear', year);
}

// Toggle annual results
function toggleAnnualResults(period) {
    const section = document.getElementById('annualResults');
    if (!section) return;
    
    if (period === 'yearly') {
        section.style.display = 'block';
        initAnnualResults(currentYear);
    } else {
        section.style.display = 'none';
    }
}

// Initialize stats cards
function initStatsCards() {
    updateData();
}

// Initialize goals section
function initGoalsSection() {
    const goalItems = document.querySelectorAll('.circular-progress');
    goalItems.forEach(item => {
        const value = item.getAttribute('data-value');
        if (value) {
            item.style.background = `conic-gradient(var(--primary) ${value}%, var(--light-gray) ${value}%)`;
        }
    });
}

// Initialize team members
function initTeamMembers() {
    const teamContainer = document.querySelector('.team-members');
    if (!teamContainer) return;
    
    teamContainer.innerHTML = '';
    
    mockData.teamMembers.forEach(member => {
        const memberElement = document.createElement('div');
        memberElement.className = 'team-member';
        memberElement.innerHTML = `
            <div class="member-avatar">${member.avatar}</div>
            <div class="member-info">
                <div class="member-name">${member.name}</div>
                <div class="member-role">${member.role}</div>
            </div>
            <div class="member-performance">${member.performance}%</div>
        `;
        teamContainer.appendChild(memberElement);
    });
}

// Initialize top customers
function initTopCustomers() {
    const customersContainer = document.getElementById('topCustomersList');
    if (!customersContainer) return;
    
    customersContainer.innerHTML = '';
    
    mockData.topCustomers.forEach(customer => {
        const customerElement = document.createElement('div');
        customerElement.className = 'customer-item';
        customerElement.innerHTML = `
            <div class="customer-avatar">${customer.avatar}</div>
            <div class="customer-info">
                <div class="customer-name">${customer.name}</div>
                <div class="customer-amount">${formatCurrency(customer.amount)} • ${customer.orders} طلبات</div>
            </div>
        `;
        customersContainer.appendChild(customerElement);
    });
}

// Initialize orders table
function initOrdersTable() {
    const ordersTableBody = document.getElementById('ordersTableBody');
    if (!ordersTableBody) return;
    
    ordersTableBody.innerHTML = '';
    
    mockData.recentOrders.forEach(order => {
        const row = document.createElement('tr');
        
        let statusClass = '', statusText = '';
        switch(order.status) {
            case 'completed': statusClass = 'completed'; statusText = 'مكتمل'; break;
            case 'pending': statusClass = 'pending'; statusText = 'قيد الانتظار'; break;
            case 'cancelled': statusClass = 'cancelled'; statusText = 'ملغي'; break;
        }
        
        row.innerHTML = `
            <td>${order.id}</td>
            <td>${order.customer}</td>
            <td>${order.date}</td>
            <td>${formatCurrency(order.amount)}</td>
            <td><span class="status ${statusClass}">${statusText}</span></td>
            <td><button class="btn-action">عرض</button></td>
        `;
        
        ordersTableBody.appendChild(row);
    });
}

// Initialize performance comparison
function initPerformanceComparison() {
    const tableBody = document.getElementById('performanceComparisonBody');
    if (!tableBody) return;
    
    tableBody.innerHTML = '';
    
    mockData.performanceComparison.forEach(item => {
        const deviation = item.actual - item.expected;
        const deviationPercentage = (deviation / item.expected) * 100;
        const achievementRate = (item.actual / item.expected) * 100;
        
        let statusClass = 'poor', statusText = 'ضعيف';
        if (achievementRate >= 100) { statusClass = 'excellent'; statusText = 'ممتاز'; }
        else if (achievementRate >= 90) { statusClass = 'good'; statusText = 'جيد'; }
        else if (achievementRate >= 75) { statusClass = 'average'; statusText = 'متوسط'; }
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${item.indicator}</td>
            <td>${formatValue(item.actual, item.unit)}</td>
            <td>${formatValue(item.expected, item.unit)}</td>
            <td class="${deviation >= 0 ? 'positive' : 'negative'}">
                ${deviation >= 0 ? '+' : ''}${formatValue(Math.abs(deviation), item.unit)} 
                (${deviationPercentage >= 0 ? '+' : ''}${deviationPercentage.toFixed(1)}%)
            </td>
            <td class="${achievementRate >= 100 ? 'positive' : achievementRate >= 90 ? 'positive' : 'negative'}">
                ${achievementRate.toFixed(1)}%
            </td>
            <td><span class="status ${statusClass}">${statusText}</span></td>
        `;
        
        tableBody.appendChild(row);
    });
}

// Format value with unit
function formatValue(value, unit) {
    if (unit === 'د.ج') return formatCurrency(value);
    if (unit === '%') return value.toFixed(1) + unit;
    return value.toLocaleString('ar-DZ') + ' ' + unit;
}

// Initialize notifications
function initNotifications() {
    const notificationList = document.getElementById('notificationList');
    if (!notificationList) return;
    
    notificationList.innerHTML = '';
    
    mockData.notifications.forEach(notification => {
        const notificationElement = document.createElement('div');
        notificationElement.className = `notification-item ${notification.unread ? 'unread' : ''}`;
        notificationElement.innerHTML = `
            <div class="notification-title">${notification.title}</div>
            <div class="notification-message">${notification.message}</div>
            <div class="notification-time">${notification.time}</div>
        `;
        notificationList.appendChild(notificationElement);
    });
}

// Initialize all charts
function initCharts() {
    initSalesChart();
    initRegionChart();
    initProductsChart();
    initTrendChart();
    setupProgressCircles();
}

// Initialize sales chart
function initSalesChart() {
    const canvas = document.getElementById('salesChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    if (window.salesChart && typeof window.salesChart.destroy === 'function') {
        window.salesChart.destroy();
    }
    
    const months = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
    
    window.salesChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: months,
            datasets: [{
                label: 'المبيعات الشهرية (د.ج)',
                data: mockData.monthlySales,
                backgroundColor: 'rgba(52, 152, 219, 0.7)',
                borderColor: 'rgba(52, 152, 219, 1)',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: { callback: function(value) { return value.toLocaleString('ar-DZ') + ' د.ج'; } }
                }
            },
            plugins: { legend: { labels: { font: { family: 'Segoe UI' } } } }
        }
    });
}

// Initialize region chart
function initRegionChart() {
    const canvas = document.getElementById('regionChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    if (window.regionChart && typeof window.regionChart.destroy === 'function') {
        window.regionChart.destroy();
    }
    
    window.regionChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: mockData.regions.map(r => r.name),
            datasets: [{
                data: mockData.regions.map(r => r.sales),
                backgroundColor: [
                    'rgba(52, 152, 219, 0.7)', 'rgba(46, 204, 113, 0.7)', 'rgba(243, 156, 18, 0.7)',
                    'rgba(231, 76, 60, 0.7)', 'rgba(155, 89, 182, 0.7)', 'rgba(26, 188, 156, 0.7)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { position: 'bottom' },
                tooltip: { callbacks: { label: function(context) { return formatCurrency(context.raw); } } }
            }
        }
    });
}

// Initialize products chart
function initProductsChart() {
    const canvas = document.getElementById('productsChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    if (window.productsChart && typeof window.productsChart.destroy === 'function') {
        window.productsChart.destroy();
    }
    
    window.productsChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: mockData.topProducts.map(p => p.name),
            datasets: [{
                label: 'المبيعات (د.ج)',
                data: mockData.topProducts.map(p => p.sales),
                backgroundColor: 'rgba(46, 204, 113, 0.7)',
                borderColor: 'rgba(46, 204, 113, 1)',
                borderWidth: 1
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: {
                    beginAtZero: true,
                    ticks: { callback: function(value) { return value.toLocaleString('ar-DZ') + ' د.ج'; } }
                }
            }
        }
    });
}

// Initialize trend chart
function initTrendChart() {
    const canvas = document.getElementById('trendChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    if (window.trendChart && typeof window.trendChart.destroy === 'function') {
        window.trendChart.destroy();
    }
    
    const baseValue = mockData.yearlyData[currentYear].totalSales / 12;
    const trendData = [];
    let currentValue = baseValue * 0.8;
    for (let i = 0; i < 12; i++) {
        trendData.push(currentValue);
        currentValue += (Math.random() * 0.4 - 0.2) * baseValue;
    }
    
    window.trendChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'],
            datasets: [{
                label: 'اتجاه المبيعات (د.ج)',
                data: trendData,
                backgroundColor: 'rgba(243, 156, 18, 0.2)',
                borderColor: 'rgba(243, 156, 18, 1)',
                borderWidth: 2,
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: false,
                    ticks: { callback: function(value) { return value.toLocaleString('ar-DZ') + ' د.ج'; } }
                }
            }
        }
    });
}

// Setup progress circles
function setupProgressCircles() {
    const progressCircles = document.querySelectorAll('.progress-circle');
    progressCircles.forEach(circle => {
        const value = circle.getAttribute('data-value');
        if (value) {
            circle.style.background = `conic-gradient(var(--primary) ${value}%, var(--light-gray) ${value}%)`;
        }
    });
}

// Setup event listeners
function setupEventListeners() {
    // Menu toggle
    const menuToggle = document.getElementById('menuToggle');
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            const sidebar = document.getElementById('sidebar');
            const container = document.querySelector('.container');
            if (sidebar) sidebar.classList.toggle('collapsed');
            if (container) container.classList.toggle('sidebar-collapsed');
        });
    }
    
    // Year selector
    const yearSelect = document.getElementById('yearSelect');
    if (yearSelect) {
        yearSelect.addEventListener('change', function() {
            currentYear = parseInt(this.value);
            updateData();
            toggleAnnualResults(currentPeriod);
            initTrendChart();
        });
    }
    
    // Period selector
    const periodSelect = document.getElementById('periodSelect');
    if (periodSelect) {
        periodSelect.addEventListener('change', function() {
            currentPeriod = this.value;
            toggleAnnualResults(currentPeriod);
            updateCharts(this.value);
        });
    }
    
    // Notification panel
    const notifBtn = document.querySelector('.notification-btn');
    if (notifBtn) {
        notifBtn.addEventListener('click', function() {
            const panel = document.getElementById('notificationPanel');
            if (panel) panel.classList.add('active');
        });
    }
    
    const closeNotif = document.getElementById('closeNotifications');
    if (closeNotif) {
        closeNotif.addEventListener('click', function() {
            const panel = document.getElementById('notificationPanel');
            if (panel) panel.classList.remove('active');
        });
    }
    
    // Chart buttons
    document.querySelectorAll('.chart-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.chart-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const chartType = this.getAttribute('data-chart');
            toggleChartData(chartType);
        });
    });
    
    // Action buttons
    document.querySelectorAll('.btn-action').forEach(btn => {
        btn.addEventListener('click', function() {
            const row = this.closest('tr');
            if (row) {
                const orderId = row.querySelector('td:first-child');
                if (orderId) {
                    alert(`عرض تفاصيل الطلب: ${orderId.textContent}`);
                }
            }
        });
    });
}

// Update charts based on period
function updateCharts(period) {
    if (!window.salesChart) return;
    
    const periods = {
        weekly: 'أسبوعي',
        monthly: 'شهري',
        quarterly: 'ربع سنوي',
        yearly: 'سنوي'
    };
    
    const originalData = window.salesChart.data.datasets[0].data;
    window.salesChart.data.datasets[0].data = originalData.map(() => 0);
    window.salesChart.update();
    
    setTimeout(() => {
        window.salesChart.data.datasets[0].data = originalData;
        window.salesChart.update();
        
        const chartTitle = document.querySelector('.chart-title');
        if (chartTitle) {
            chartTitle.textContent = `المبيعات (${periods[period]}) - د.ج`;
        }
    }, 1000);
}

// Toggle chart data
function toggleChartData(type) {
    if (!window.salesChart) return;
    
    if (type === 'sales') {
        window.salesChart.data.datasets[0].data = mockData.monthlySales;
        window.salesChart.data.datasets[0].label = 'المبيعات الشهرية (د.ج)';
    } else {
        window.salesChart.data.datasets[0].data = mockData.monthlyRevenue;
        window.salesChart.data.datasets[0].label = 'الإيرادات الشهرية (د.ج)';
    }
    window.salesChart.update();
}

// Simulate real-time updates
function simulateRealTimeUpdates() {
    setInterval(() => {
        const randomUpdate = Math.random();
        
        if (randomUpdate > 0.7) {
            const newOrder = {
                id: `ORD-${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}`,
                customer: mockData.recentOrders[Math.floor(Math.random() * mockData.recentOrders.length)].customer,
                date: new Date().toISOString().split('T')[0],
                amount: Math.floor(Math.random() * 50000) + 10000,
                status: 'completed',
                items: Math.floor(Math.random() * 5) + 1
            };
            
            mockData.recentOrders.unshift(newOrder);
            mockData.recentOrders.pop();
            
            initOrdersTable();
            
            const yearData = mockData.yearlyData[currentYear];
            yearData.totalSales += newOrder.amount;
            yearData.totalRevenue += newOrder.amount * 0.8;
            yearData.successfulDeals += 1;
            updateData();
            
            const newNotification = {
                id: mockData.notifications.length + 1,
                title: 'طلب جديد',
                message: `تم استلام طلب جديد من ${newOrder.customer} بقيمة ${formatCurrency(newOrder.amount)}`,
                time: 'الآن',
                unread: true
            };
            
            mockData.notifications.unshift(newNotification);
            initNotifications();
            
            const notifCount = document.querySelector('.notification-count');
            if (notifCount) {
                notifCount.textContent = mockData.notifications.filter(n => n.unread).length;
            }
        }
    }, 10000);
}

// Export dashboard API
window.dashboard = {
    refreshData: function() {
        updateData();
        initOrdersTable();
        initPerformanceComparison();
        initCharts();
    },
    
    getPerformanceData: function() {
        const yearData = mockData.yearlyData[currentYear];
        return {
            sales: yearData.totalSales,
            revenue: yearData.totalRevenue,
            customers: yearData.totalCustomers,
            successfulDeals: yearData.successfulDeals
        };
    },
    
    setYear: function(year) {
        currentYear = year;
        const yearSelect = document.getElementById('yearSelect');
        if (yearSelect) yearSelect.value = year;
        updateData();
        toggleAnnualResults(currentPeriod);
    },
    
    getRevenueBreakdown: function() {
        return mockData.revenueBreakdown[currentYear];
    }
};

console.log('✅ Sales Dashboard loaded successfully');
console.log('📊 Current year:', currentYear);
console.log('📈 Current period:', currentPeriod);