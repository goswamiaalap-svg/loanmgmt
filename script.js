// Dummy Data for Loans Table
const loansData = [
    {
        loanId: 'NIC000567',
        company: 'ZXC LLC',
        type: 'Eq & Fin',
        underwriter: 'Jamie Kafka',
        affiliate: 'Prestige Glob',
        amount: '$12,000.00',
        status: 'Approved'
    },
    {
        loanId: 'NIC000568',
        company: 'ZXC LLC',
        type: 'Eq & Fin',
        underwriter: 'Jamie Kafka',
        affiliate: 'Prestige Glob',
        amount: '$12,000.00',
        status: 'Approved'
    },
    {
        loanId: 'NIC000569',
        company: 'TechFlow Inc',
        type: 'Bridge',
        underwriter: 'Sarah Johnson',
        affiliate: 'Global Partners',
        amount: '$25,500.00',
        status: 'Pending'
    },
    {
        loanId: 'NIC000570',
        company: 'Innovation Labs',
        type: 'Term',
        underwriter: 'Michael Chen',
        affiliate: 'Premier Capital',
        amount: '$45,000.00',
        status: 'Approved'
    },
    {
        loanId: 'NIC000571',
        company: 'StartUp Ventures',
        type: 'Eq & Fin',
        underwriter: 'Emily Davis',
        affiliate: 'Growth Fund',
        amount: '$18,750.00',
        status: 'Rejected'
    },
    {
        loanId: 'NIC000572',
        company: 'Digital Solutions',
        type: 'Revolving',
        underwriter: 'James Wilson',
        affiliate: 'Prestige Glob',
        amount: '$32,000.00',
        status: 'Approved'
    },
    {
        loanId: 'NIC000573',
        company: 'Commerce Pro',
        type: 'Bridge',
        underwriter: 'Jamie Kafka',
        affiliate: 'Global Partners',
        amount: '$15,250.00',
        status: 'Pending'
    },
    {
        loanId: 'NIC000574',
        company: 'Logistics Corp',
        type: 'Term',
        underwriter: 'Sarah Johnson',
        affiliate: 'Premier Capital',
        amount: '$55,000.00',
        status: 'Approved'
    },
    {
        loanId: 'NIC000575',
        company: 'Finance Hub',
        type: 'Eq & Fin',
        underwriter: 'Michael Chen',
        affiliate: 'Growth Fund',
        amount: '$28,900.00',
        status: 'Approved'
    },
    {
        loanId: 'NIC000576',
        company: 'Market Trends',
        type: 'Revolving',
        underwriter: 'Emily Davis',
        affiliate: 'Prestige Glob',
        amount: '$20,000.00',
        status: 'Pending'
    }
];

// State Variables
let filteredData = [...loansData];
let currentSortColumn = null;
let sortAscending = true;

// DOM Elements
const sidebar = document.getElementById('sidebar');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section');
const tableBody = document.getElementById('tableBody');
const loansTable = document.getElementById('loansTable');
const filterInput = document.getElementById('filterInput');
const statusFilter = document.getElementById('statusFilter');
const sortBtn = document.getElementById('sortBtn');
const nextBtn = document.getElementById('nextBtn');
const connectBtn = document.getElementById('connectBtn');
const modal = document.getElementById('modal');
const overlay = document.getElementById('overlay');
const modalClose = document.getElementById('modalClose');
const modalBtn = document.getElementById('modalBtn');
const modalTitle = document.getElementById('modalTitle');
const modalMessage = document.getElementById('modalMessage');
const rowCount = document.getElementById('rowCount');

// ===================== INITIALIZATION =====================
document.addEventListener('DOMContentLoaded', function() {
    renderTable();
    setupEventListeners();
});

// ===================== EVENT LISTENERS =====================
function setupEventListeners() {
    // Navigation
    navLinks.forEach(link => {
        link.addEventListener('click', handleNavigation);
    });

    // Menu Toggle
    menuToggle.addEventListener('click', toggleSidebar);

    // Table Controls
    filterInput.addEventListener('input', applyFilters);
    statusFilter.addEventListener('change', applyFilters);
    sortBtn.addEventListener('click', toggleSort);

    // Table Header Sorting
    document.querySelectorAll('.loans-table th[data-sort]').forEach(header => {
        header.addEventListener('click', handleColumnSort);
    });

    // Demo Buttons
    nextBtn.addEventListener('click', handleNextClick);
    connectBtn.addEventListener('click', handleConnectClick);

    // Modal Controls
    modalClose.addEventListener('click', closeModal);
    modalBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', closeModal);
}

// ===================== NAVIGATION =====================
function handleNavigation(e) {
    e.preventDefault();
    const targetSection = this.getAttribute('data-section');
    
    // Remove active class from all links
    navLinks.forEach(link => link.classList.remove('active'));
    
    // Add active class to clicked link
    this.classList.add('active');
    
    // Hide all sections
    sections.forEach(section => section.classList.remove('active'));
    
    // Show target section
    const targetElement = document.getElementById(targetSection);
    if (targetElement) {
        targetElement.classList.add('active');
    }

    // Close mobile menu
    if (window.innerWidth < 768) {
        closeSidebar();
    }
}

// Sidebar Toggle
function toggleSidebar() {
    const navMenu = document.querySelector('.nav-menu');
    const isCollapsed = sidebar.classList.toggle('collapsed');
    document.body.classList.toggle('sidebar-collapsed', isCollapsed);
    navMenu.classList.toggle('active', !isCollapsed);
    updateToggleIcon(isCollapsed);
}

function closeSidebar() {
    const navMenu = document.querySelector('.nav-menu');
    sidebar.classList.add('collapsed');
    document.body.classList.add('sidebar-collapsed');
    navMenu.classList.remove('active');
    updateToggleIcon(true);
}

function updateToggleIcon(collapsed) {
    const spans = menuToggle.querySelectorAll('span');
    if (collapsed) {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    } else {
        spans[0].style.transform = 'rotate(45deg) translate(10px, 10px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(7px, -7px)';
    }
}

// ===================== TABLE RENDERING =====================
function renderTable() {
    tableBody.innerHTML = '';
    
    if (filteredData.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="8" style="text-align: center; padding: 32px; color: #999;">No loans found</td></tr>';
        rowCount.textContent = 'Showing 0 rows';
        return;
    }

    filteredData.forEach(loan => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${escapeHtml(loan.loanId)}</td>
            <td>${escapeHtml(loan.company)}</td>
            <td>${escapeHtml(loan.type)}</td>
            <td>${escapeHtml(loan.underwriter)}</td>
            <td>${escapeHtml(loan.affiliate)}</td>
            <td>${escapeHtml(loan.amount)}</td>
            <td>
                <span class="status-badge status-${loan.status.toLowerCase()}">
                    ${escapeHtml(loan.status)}
                </span>
            </td>
            <td>
                <button class="action-btn" onclick="viewLoan('${loan.loanId}')">View</button>
            </td>
        `;
        tableBody.appendChild(row);
    });

    rowCount.textContent = `Showing ${filteredData.length} row${filteredData.length !== 1 ? 's' : ''}`;
}

// ===================== FILTERING & SORTING =====================
function applyFilters() {
    const searchTerm = filterInput.value.toLowerCase().trim();
    const statusValue = statusFilter.value;

    filteredData = loansData.filter(loan => {
        const matchesSearch = 
            loan.loanId.toLowerCase().includes(searchTerm) ||
            loan.company.toLowerCase().includes(searchTerm) ||
            loan.underwriter.toLowerCase().includes(searchTerm) ||
            loan.type.toLowerCase().includes(searchTerm);
        
        const matchesStatus = !statusValue || loan.status === statusValue;

        return matchesSearch && matchesStatus;
    });

    renderTable();
}

function handleColumnSort(e) {
    const column = e.target.getAttribute('data-sort');
    
    if (currentSortColumn === column) {
        sortAscending = !sortAscending;
    } else {
        currentSortColumn = column;
        sortAscending = true;
    }

    filteredData.sort((a, b) => {
        let aValue = a[column];
        let bValue = b[column];

        // Handle numeric values
        if (column === 'amount') {
            aValue = parseFloat(aValue.replace(/[^0-9.-]+/g, ''));
            bValue = parseFloat(bValue.replace(/[^0-9.-]+/g, ''));
        }

        // Handle string comparison
        if (typeof aValue === 'string') {
            aValue = aValue.toLowerCase();
            bValue = bValue.toLowerCase();
        }

        if (aValue < bValue) {
            return sortAscending ? -1 : 1;
        }
        if (aValue > bValue) {
            return sortAscending ? 1 : -1;
        }
        return 0;
    });

    renderTable();
    updateSortIndicators(column);
}

function toggleSort() {
    if (currentSortColumn) {
        sortAscending = !sortAscending;
    } else {
        currentSortColumn = 'amount';
        sortAscending = false;
    }

    if (currentSortColumn) {
        filteredData.sort((a, b) => {
            let aValue = a[currentSortColumn];
            let bValue = b[currentSortColumn];

            if (currentSortColumn === 'amount') {
                aValue = parseFloat(aValue.replace(/[^0-9.-]+/g, ''));
                bValue = parseFloat(bValue.replace(/[^0-9.-]+/g, ''));
            }

            if (typeof aValue === 'string') {
                aValue = aValue.toLowerCase();
                bValue = bValue.toLowerCase();
            }

            if (aValue < bValue) return sortAscending ? -1 : 1;
            if (aValue > bValue) return sortAscending ? 1 : -1;
            return 0;
        });

        renderTable();
    }
}

function updateSortIndicators(column) {
    document.querySelectorAll('.loans-table th').forEach(th => {
        const sortAttr = th.getAttribute('data-sort');
        if (sortAttr === column) {
            th.style.color = 'var(--primary-orange)';
            th.textContent += sortAscending ? ' ▲' : ' ▼';
        }
    });
}

// ===================== MODAL FUNCTIONS =====================
function showModal(title, message) {
    modalTitle.textContent = title;
    modalMessage.textContent = message;
    modal.classList.add('active');
    overlay.classList.add('active');
}

function closeModal() {
    modal.classList.remove('active');
    overlay.classList.remove('active');
}

// ===================== BUTTON HANDLERS =====================
function handleNextClick() {
    showModal(
        'Apply For Funding',
        'Thank you for your interest! Our team will review your application and contact you shortly with the next steps.'
    );
}

function handleConnectClick() {
    showModal(
        'Contact Underwriter',
        'You will be connected with Jonathan Doe shortly. This is a demo, so no actual connection will be made.'
    );
}

function viewLoan(loanId) {
    const loan = loansData.find(l => l.loanId === loanId);
    if (loan) {
        showModal(
            `Loan Details - ${loanId}`,
            `Company: ${loan.company}\nType: ${loan.type}\nAmount: ${loan.amount}\nStatus: ${loan.status}`
        );
    }
}

// ===================== UTILITY FUNCTIONS =====================
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ===================== RESPONSIVE ADJUSTMENTS =====================
window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
        sidebar.classList.remove('collapsed');
        document.body.classList.remove('sidebar-collapsed');
        updateToggleIcon(false);
    }
});

// Close modal when clicking outside
document.addEventListener('click', function(e) {
    if (e.target === overlay) {
        closeModal();
    }
});

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// ===================== ACCESSIBILITY ENHANCEMENTS =====================
// Add keyboard navigation for table
document.addEventListener('keydown', function(e) {
    if (e.ctrlKey && e.key === 'f') {
        e.preventDefault();
        filterInput.focus();
    }
});

// Add ARIA labels for screen readers
document.addEventListener('DOMContentLoaded', function() {
    // Already handled in HTML with semantic tags and labels
});

// ===================== PERFORMANCE OPTIMIZATION =====================
// Debounce filter input for better performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

const debouncedFilter = debounce(applyFilters, 300);
filterInput.addEventListener('input', debouncedFilter);

// ===================== LOCAL STORAGE (Optional) =====================
// Save user preferences
function savePreferences() {
    const preferences = {
        sortColumn: currentSortColumn,
        sortAscending: sortAscending
    };
    localStorage.setItem('loanDashboardPrefs', JSON.stringify(preferences));
}

function loadPreferences() {
    const saved = localStorage.getItem('loanDashboardPrefs');
    if (saved) {
        const prefs = JSON.parse(saved);
        currentSortColumn = prefs.sortColumn;
        sortAscending = prefs.sortAscending;
    }
}

// Save preferences before unload
window.addEventListener('beforeunload', savePreferences);

// Load preferences on startup
loadPreferences();

// ===================== DEMO ENHANCEMENTS =====================
// Add loading animation for demo purposes
function showLoadingState(button) {
    const originalText = button.textContent;
    button.disabled = true;
    button.textContent = 'Loading...';
    
    setTimeout(() => {
        button.disabled = false;
        button.textContent = originalText;
    }, 1000);
}

// Animate card numbers on page load
function animateNumbers() {
    const numbers = document.querySelectorAll('.card-number');
    numbers.forEach(num => {
        const finalValue = parseInt(num.textContent);
        let currentValue = 0;
        const increment = Math.ceil(finalValue / 30);
        const interval = setInterval(() => {
            currentValue += increment;
            if (currentValue >= finalValue) {
                num.textContent = finalValue;
                clearInterval(interval);
            } else {
                num.textContent = currentValue;
            }
        }, 50);
    });
}

// Run animations when dashboard section loads
const dashboardSection = document.getElementById('dashboard');
if (dashboardSection) {
    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (dashboardSection.classList.contains('active')) {
                animateNumbers();
            }
        });
    });

    observer.observe(dashboardSection, { attributes: true, attributeFilter: ['class'] });
}

// Initial animation on page load
window.addEventListener('load', animateNumbers);

// ===================== ACCESSIBILITY & ARIA =====================
// Enhance aria-labels
document.querySelectorAll('.nav-link').forEach(link => {
    const label = link.querySelector('.nav-label').textContent;
    link.setAttribute('aria-label', label);
});

// Update table accessibility
loansTable.setAttribute('role', 'table');
loansTable.setAttribute('aria-label', 'Applied loans table');
