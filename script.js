// ============================================================
// ADVANCED DATA GRID
// Features: Formula Bar | Sparklines | Pivot Table
// ============================================================

// ==================== STATE MANAGEMENT ====================

let state = {
    data: [],
    filteredData: [],
    columns: [],
    selectedRows: new Set(),
    currentPage: 1,
    pageSize: 10,
    sortColumn: null,
    sortDirection: 'asc',
    globalSearch: '',
    columnFilters: {},
    quickFilters: [],
    currentView: 'table', // 'table' | 'pivot'

    // Formula Bar State
    editingCell: null,      // { rowIndex, colKey, originalValue }
    formulaData: {},       // Stores formulas: { "rowIndex|colKey": "=B2+C2" }

    // Sparkline State
    sparklineData: {},     // Stores historical data for sparklines

    // Pivot State
    pivotConfig: {
        rows: [],          // Column keys for row fields
        cols: [],          // Column keys for column fields
        values: [],        // Column keys for value fields
        aggregation: 'sum' // sum, avg, count, min, max
    },
    pivotResult: null
};

// Sample data with sparkline history
const sampleData = [
    { id: 1, name: "Alice Johnson", email: "alice@techcorp.com", department: "Engineering", role: "Senior Developer", salary: 125000, status: "Active", joinDate: "2021-03-15", performance: 92, salesHistory: [85000, 92000, 88000, 95000, 102000, 110000, 115000, 125000] },
    { id: 2, name: "Bob Smith", email: "bob@techcorp.com", department: "Marketing", role: "Marketing Manager", salary: 95000, status: "Active", joinDate: "2020-07-22", performance: 88, salesHistory: [70000, 75000, 72000, 80000, 85000, 90000, 92000, 95000] },
    { id: 3, name: "Carol Williams", email: "carol@techcorp.com", department: "Engineering", role: "Junior Developer", salary: 72000, status: "Probation", joinDate: "2023-01-10", performance: 78, salesHistory: [45000, 48000, 50000, 52000, 55000, 60000, 65000, 72000] },
    { id: 4, name: "David Brown", email: "david@techcorp.com", department: "Sales", role: "Sales Lead", salary: 110000, status: "Active", joinDate: "2019-11-05", performance: 95, salesHistory: [90000, 95000, 92000, 98000, 105000, 108000, 112000, 110000] },
    { id: 5, name: "Eva Martinez", email: "eva@techcorp.com", department: "HR", role: "HR Director", salary: 105000, status: "Active", joinDate: "2018-05-14", performance: 90, salesHistory: [80000, 82000, 85000, 88000, 92000, 96000, 100000, 105000] },
    { id: 6, name: "Frank Lee", email: "frank@techcorp.com", department: "Engineering", role: "DevOps Engineer", salary: 115000, status: "Inactive", joinDate: "2022-08-30", performance: 85, salesHistory: [75000, 78000, 80000, 82000, 85000, 90000, 95000, 115000] },
    { id: 7, name: "Grace Chen", email: "grace@techcorp.com", department: "Design", role: "UX Designer", salary: 98000, status: "Active", joinDate: "2021-09-12", performance: 93, salesHistory: [65000, 70000, 72000, 75000, 80000, 85000, 90000, 98000] },
    { id: 8, name: "Henry Wilson", email: "henry@techcorp.com", department: "Sales", role: "Account Executive", salary: 85000, status: "Probation", joinDate: "2023-03-01", performance: 72, salesHistory: [40000, 42000, 45000, 48000, 50000, 55000, 60000, 85000] },
    { id: 9, name: "Ivy Thompson", email: "ivy@techcorp.com", department: "Engineering", role: "Tech Lead", salary: 140000, status: "Active", joinDate: "2017-12-01", performance: 96, salesHistory: [100000, 105000, 110000, 115000, 120000, 125000, 130000, 140000] },
    { id: 10, name: "Jack Anderson", email: "jack@techcorp.com", department: "Marketing", role: "Content Strategist", salary: 78000, status: "Active", joinDate: "2022-04-18", performance: 87, salesHistory: [55000, 58000, 60000, 62000, 65000, 70000, 74000, 78000] },
    { id: 11, name: "Karen White", email: "karen@techcorp.com", department: "Finance", role: "Financial Analyst", salary: 88000, status: "Active", joinDate: "2020-02-28", performance: 91, salesHistory: [60000, 65000, 68000, 70000, 75000, 80000, 84000, 88000] },
    { id: 12, name: "Leo Garcia", email: "leo@techcorp.com", department: "Engineering", role: "Frontend Developer", salary: 102000, status: "Inactive", joinDate: "2021-06-15", performance: 82, salesHistory: [70000, 72000, 75000, 78000, 80000, 85000, 90000, 102000] },
    { id: 13, name: "Mia Robinson", email: "mia@techcorp.com", department: "Design", role: "Product Designer", salary: 108000, status: "Active", joinDate: "2019-09-20", performance: 94, salesHistory: [75000, 80000, 82000, 85000, 90000, 95000, 100000, 108000] },
    { id: 14, name: "Noah Clark", email: "noah@techcorp.com", department: "Sales", role: "Sales Manager", salary: 120000, status: "Active", joinDate: "2018-11-11", performance: 89, salesHistory: [95000, 98000, 100000, 102000, 105000, 110000, 115000, 120000] },
    { id: 15, name: "Olivia Rodriguez", email: "olivia@techcorp.com", department: "HR", role: "Recruiter", salary: 68000, status: "Probation", joinDate: "2023-05-22", performance: 76, salesHistory: [35000, 38000, 40000, 42000, 45000, 50000, 55000, 68000] },
    { id: 16, name: "Paul Lewis", email: "paul@techcorp.com", department: "Engineering", role: "Backend Developer", salary: 118000, status: "Active", joinDate: "2020-10-05", performance: 90, salesHistory: [80000, 85000, 88000, 90000, 95000, 100000, 108000, 118000] },
    { id: 17, name: "Quinn Walker", email: "quinn@techcorp.com", department: "Marketing", role: "SEO Specialist", salary: 72000, status: "Active", joinDate: "2022-01-17", performance: 84, salesHistory: [50000, 52000, 54000, 56000, 58000, 62000, 66000, 72000] },
    { id: 18, name: "Rachel Hall", email: "rachel@techcorp.com", department: "Finance", role: "Accountant", salary: 76000, status: "Inactive", joinDate: "2021-04-30", performance: 88, salesHistory: [55000, 58000, 60000, 62000, 65000, 68000, 72000, 76000] },
    { id: 19, name: "Sam Young", email: "sam@techcorp.com", department: "Engineering", role: "Mobile Developer", salary: 112000, status: "Active", joinDate: "2019-07-08", performance: 92, salesHistory: [78000, 82000, 85000, 88000, 92000, 96000, 100000, 112000] },
    { id: 20, name: "Tina King", email: "tina@techcorp.com", department: "Design", role: "Creative Director", salary: 135000, status: "Active", joinDate: "2017-03-25", performance: 97, salesHistory: [90000, 95000, 100000, 105000, 110000, 115000, 125000, 135000] }
];

// ==================== INITIALIZATION ====================

function init() {
    loadData(sampleData);
    render();
    setupFormulaBarListeners();
}

function loadData(data) {
    if (!Array.isArray(data) || data.length === 0) {
        showToast('Invalid or empty data', 'error');
        return;
    }

    state.data = data;
    state.columns = inferColumns(data);
    state.filteredData = [...data];
    state.selectedRows.clear();
    state.currentPage = 1;
    state.sortColumn = null;
    state.sortDirection = 'asc';
    state.globalSearch = '';
    state.columnFilters = {};
    state.formulaData = {};
    state.pivotResult = null;

    generateQuickFilters();
    applyFilters();
}

function inferColumns(data) {
    if (data.length === 0) return [];
    const keys = Object.keys(data[0]);
    return keys.map(key => {
        const values = data.map(row => row[key]);
        const types = values.map(v => typeof v);
        const isNumber = types.every(t => t === 'number');
        const isCurrency = isNumber && ['salary', 'price', 'cost', 'amount', 'budget', 'revenue'].some(c => key.toLowerCase().includes(c));
        const isDate = !isNumber && values.every(v => !isNaN(Date.parse(v)));
        const isStatus = ['status', 'state', 'phase', 'priority'].some(c => key.toLowerCase().includes(c));
        const isSparkline = key.toLowerCase().includes('history') || key.toLowerCase().includes('trend');

        return {
            key,
            label: key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase()),
            type: isSparkline ? 'sparkline' : isCurrency ? 'currency' : isNumber ? 'number' : isDate ? 'date' : isStatus ? 'status' : 'text',
            sortable: true,
            filterable: true,
            editable: isNumber || !isSparkline
        };
    });
}

// ==================== FORMATTING UTILITIES ====================

function formatCurrency(value) {
    if (value === null || value === undefined) return '-';
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(value);
}

function formatNumber(value, decimals = 0) {
    if (value === null || value === undefined) return '-';
    return new Intl.NumberFormat('en-US', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
    }).format(value);
}

function formatDate(value) {
    if (!value) return '-';
    const date = new Date(value);
    if (isNaN(date)) return value;
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

function renderStatusBadge(value) {
    const status = String(value).toLowerCase();
    let className = 'badge-info';

    if (['active', 'completed', 'success', 'paid', 'approved'].includes(status)) {
        className = 'badge-success';
    } else if (['inactive', 'cancelled', 'failed', 'rejected'].includes(status)) {
        className = 'badge-danger';
    } else if (['pending', 'probation', 'review', 'warning'].includes(status)) {
        className = 'badge-warning';
    }

    return `<span class="cell-badge ${className}">${value}</span>`;
}

// ==================== TOAST NOTIFICATIONS ====================

function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    const icons = {
        success: '<svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>',
        error: '<svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>',
        info: '<svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>'
    };

    toast.innerHTML = `${icons[type]} ${message}`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        toast.style.transition = 'all 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ==================== IMPORT / EXPORT ====================

function openImportModal() {
    document.getElementById('importModal').classList.add('active');
    document.getElementById('jsonInput').value = '';
    document.getElementById('jsonInput').focus();
}

function closeImportModal() {
    document.getElementById('importModal').classList.remove('active');
}

function importJSON() {
    const input = document.getElementById('jsonInput').value.trim();

    if (!input) {
        showToast('Please enter JSON data', 'error');
        return;
    }

    try {
        const data = JSON.parse(input);

        if (!Array.isArray(data)) {
            showToast('JSON must be an array of objects', 'error');
            return;
        }

        if (data.length === 0) {
            showToast('Array cannot be empty', 'error');
            return;
        }

        loadData(data);
        closeImportModal();
        showToast(`Successfully imported ${data.length} rows`, 'success');
        render();
    } catch (e) {
        showToast('Invalid JSON: ' + e.message, 'error');
    }
}

function exportSelected() {
    let dataToExport;

    if (state.selectedRows.size > 0) {
        dataToExport = Array.from(state.selectedRows).map(idx => state.filteredData[idx]);
    } else {
        dataToExport = state.filteredData;
    }

    if (dataToExport.length === 0) {
        showToast('No data to export', 'error');
        return;
    }

    const blob = new Blob([JSON.stringify(dataToExport, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `data-export-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    showToast(`Exported ${dataToExport.length} rows`, 'success');
}

// ==================== FILTERING & SORTING ====================

function handleGlobalSearch(value) {
    state.globalSearch = value.toLowerCase();
    state.currentPage = 1;
    applyFilters();
    render();
}

function applyFilters() {
    let result = [...state.data];

    if (state.globalSearch) {
        result = result.filter(row => {
            return Object.values(row).some(val => 
                String(val).toLowerCase().includes(state.globalSearch)
            );
        });
    }

    state.quickFilters.forEach(filter => {
        if (filter.active) {
            result = result.filter(row => String(row[filter.column]).toLowerCase() === String(filter.value).toLowerCase());
        }
    });

    state.filteredData = result;
    applySort();
}

function applySort() {
    if (!state.sortColumn) return;

    const col = state.columns.find(c => c.key === state.sortColumn);
    if (!col) return;

    state.filteredData.sort((a, b) => {
        let valA = a[state.sortColumn];
        let valB = b[state.sortColumn];

        if (col.type === 'number' || col.type === 'currency') {
            valA = Number(valA) || 0;
            valB = Number(valB) || 0;
        } else if (col.type === 'date') {
            valA = new Date(valA).getTime() || 0;
            valB = new Date(valB).getTime() || 0;
        } else {
            valA = String(valA).toLowerCase();
            valB = String(valB).toLowerCase();
        }

        if (valA < valB) return state.sortDirection === 'asc' ? -1 : 1;
        if (valA > valB) return state.sortDirection === 'asc' ? 1 : -1;
        return 0;
    });
}

function handleSort(columnKey) {
    if (state.sortColumn === columnKey) {
        state.sortDirection = state.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
        state.sortColumn = columnKey;
        state.sortDirection = 'asc';
    }

    applySort();
    render();
}

function generateQuickFilters() {
    const container = document.getElementById('quickFilters');
    const statusCol = state.columns.find(c => c.type === 'status');

    if (!statusCol) {
        container.innerHTML = '';
        return;
    }

    const uniqueValues = [...new Set(state.data.map(row => row[statusCol.key]))];

    state.quickFilters = uniqueValues.map(val => ({
        column: statusCol.key,
        value: val,
        active: false
    }));

    renderQuickFilters();
}

function renderQuickFilters() {
    const container = document.getElementById('quickFilters');

    if (state.quickFilters.length === 0) {
        container.innerHTML = '';
        return;
    }

    container.innerHTML = state.quickFilters.map((filter, idx) => `
        <span class="quick-filter-tag ${filter.active ? 'active' : ''}" onclick="toggleQuickFilter(${idx})">
            ${filter.value}
            ${filter.active ? `<svg class="remove" onclick="event.stopPropagation(); toggleQuickFilter(${idx})" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>` : ''}
        </span>
    `).join('');
}

function toggleQuickFilter(index) {
    state.quickFilters[index].active = !state.quickFilters[index].active;
    state.currentPage = 1;
    applyFilters();
    renderQuickFilters();
    render();
}

function clearFilters() {
    state.globalSearch = '';
    state.quickFilters.forEach(f => f.active = false);
    state.columnFilters = {};
    document.getElementById('globalSearch').value = '';
    state.currentPage = 1;
    applyFilters();
    renderQuickFilters();
    render();
    showToast('All filters cleared', 'info');
}

// ==================== PAGINATION ====================

function goToPage(page) {
    const totalPages = Math.ceil(state.filteredData.length / state.pageSize) || 1;
    if (page < 1 || page > totalPages) return;

    state.currentPage = page;
    render();
}

function changePageSize(size) {
    state.pageSize = parseInt(size);
    state.currentPage = 1;
    render();
}

// ==================== ROW SELECTION ====================

function toggleRowSelection(index) {
    if (state.selectedRows.has(index)) {
        state.selectedRows.delete(index);
    } else {
        state.selectedRows.add(index);
    }
    render();
}

function toggleSelectAll() {
    const start = (state.currentPage - 1) * state.pageSize;
    const end = Math.min(start + state.pageSize, state.filteredData.length);
    const currentPageIndices = [];

    for (let i = start; i < end; i++) {
        currentPageIndices.push(i);
    }

    const allSelected = currentPageIndices.every(idx => state.selectedRows.has(idx));

    if (allSelected) {
        currentPageIndices.forEach(idx => state.selectedRows.delete(idx));
    } else {
        currentPageIndices.forEach(idx => state.selectedRows.add(idx));
    }

    render();
}

function isAllSelected() {
    const start = (state.currentPage - 1) * state.pageSize;
    const end = Math.min(start + state.pageSize, state.filteredData.length);

    if (start >= end) return false;

    for (let i = start; i < end; i++) {
        if (!state.selectedRows.has(i)) return false;
    }
    return true;
}

function deleteSelected() {
    if (state.selectedRows.size === 0) return;

    const indices = Array.from(state.selectedRows).sort((a, b) => b - a);
    indices.forEach(idx => {
        const actualDataIndex = state.data.indexOf(state.filteredData[idx]);
        if (actualDataIndex > -1) state.data.splice(actualDataIndex, 1);
    });

    state.selectedRows.clear();
    state.currentPage = 1;

    if (state.data.length > 0) {
        state.columns = inferColumns(state.data);
    }

    applyFilters();
    generateQuickFilters();
    render();
    showToast(`Deleted ${indices.length} row${indices.length > 1 ? 's' : ''}`, 'success');
}

// ==================== VIEW SWITCHING ====================

function switchView(view) {
    state.currentView = view;

    document.querySelectorAll('.view-tab').forEach(tab => {
        tab.classList.toggle('active', tab.dataset.view === view);
    });

    if (view === 'table') {
        document.getElementById('tableWrapper').style.display = 'block';
        document.getElementById('pivotResultWrapper').style.display = 'none';
        document.getElementById('pivotPanel').style.display = 'none';
        document.getElementById('formulaBar').classList.remove('disabled');
    } else {
        document.getElementById('tableWrapper').style.display = 'none';
        document.getElementById('pivotResultWrapper').style.display = 'block';
        document.getElementById('pivotPanel').style.display = 'grid';
        document.getElementById('formulaBar').classList.add('disabled');
        renderPivotAvailableFields();
    }

    render();
}

// ============================================================
// FEATURE: REAL-TIME FORMULA BAR
// Excel-style formula input bar for cell editing and formulas
// Supports: direct values, cell references (=A1+B1), basic functions
// ============================================================

// Setup event listeners for formula bar
function setupFormulaBarListeners() {
    const formulaInput = document.getElementById('formulaInput');

    formulaInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            confirmFormulaEdit();
        } else if (e.key === 'Escape') {
            cancelFormulaEdit();
        }
    });
}

// Get cell reference from row and column (A1, B2, etc.)
function getCellRef(rowIndex, colIndex) {
    const colLetter = String.fromCharCode(65 + colIndex); // A, B, C...
    return colLetter + (rowIndex + 1);
}

// Parse cell reference (A1) to row and column indices
function parseCellRef(ref) {
    const match = ref.match(/^([A-Z]+)(\d+)$/);
    if (!match) return null;
    const colIndex = match[1].charCodeAt(0) - 65;
    const rowIndex = parseInt(match[2]) - 1;
    return { rowIndex, colIndex };
}

// Get column index from key
function getColumnIndex(colKey) {
    return state.columns.findIndex(c => c.key === colKey);
}

// Get column key from index
function getColumnKey(colIndex) {
    return state.columns[colIndex]?.key;
}

// Start editing a cell
function startCellEdit(rowIndex, colKey) {
    const colIndex = getColumnIndex(colKey);
    const cellRef = getCellRef(rowIndex, colIndex);
    const currentValue = state.filteredData[rowIndex][colKey];
    const formulaKey = `${rowIndex}|${colKey}`;
    const existingFormula = state.formulaData[formulaKey];

    state.editingCell = { rowIndex, colKey, originalValue: currentValue };

    // Update formula bar
    document.getElementById('formulaCellRef').textContent = cellRef;
    const input = document.getElementById('formulaInput');
    input.value = existingFormula || currentValue || '';
    input.focus();
    input.select();

    // Highlight the cell being edited
    document.querySelectorAll('td.editing-cell').forEach(td => td.classList.remove('editing-cell'));
    const cell = document.querySelector(`td[data-row="${rowIndex}"][data-col="${colKey}"]`);
    if (cell) cell.classList.add('editing-cell');
}

// Cancel formula editing
function cancelFormulaEdit() {
    if (!state.editingCell) return;

    state.editingCell = null;
    document.getElementById('formulaInput').value = '';
    document.getElementById('formulaCellRef').textContent = 'A1';
    document.querySelectorAll('td.editing-cell').forEach(td => td.classList.remove('editing-cell'));
}

// Confirm formula editing
function confirmFormulaEdit() {
    if (!state.editingCell) return;

    const { rowIndex, colKey } = state.editingCell;
    const input = document.getElementById('formulaInput');
    const value = input.value.trim();

    if (value.startsWith('=')) {
        // It's a formula
        const formulaKey = `${rowIndex}|${colKey}`;
        state.formulaData[formulaKey] = value;

        try {
            const result = evaluateFormula(value, rowIndex, colKey);
            state.filteredData[rowIndex][colKey] = result;
            showToast('Formula applied', 'success');
        } catch (e) {
            showToast('Formula error: ' + e.message, 'error');
            return;
        }
    } else {
        // Direct value
        const formulaKey = `${rowIndex}|${colKey}`;
        delete state.formulaData[formulaKey];

        const col = state.columns.find(c => c.key === colKey);
        if (col && (col.type === 'number' || col.type === 'currency')) {
            state.filteredData[rowIndex][colKey] = Number(value) || 0;
        } else {
            state.filteredData[rowIndex][colKey] = value;
        }
        showToast('Value updated', 'success');
    }

    // Recalculate all formulas
    recalculateAllFormulas();

    state.editingCell = null;
    input.value = '';
    document.getElementById('formulaCellRef').textContent = 'A1';
    document.querySelectorAll('td.editing-cell').forEach(td => td.classList.remove('editing-cell'));

    render();
}

// Evaluate a formula string
function evaluateFormula(formula, currentRow, currentCol) {
    // Remove leading =
    let expr = formula.substring(1).trim();

    // Replace cell references with actual values
    // Pattern: A1, B2, AA10, etc.
    const cellRefPattern = /([A-Z]+)(\d+)/g;

    expr = expr.replace(cellRefPattern, (match, colLetters, rowNum) => {
        const colIndex = colLetters.charCodeAt(0) - 65;
        const rowIndex = parseInt(rowNum) - 1;

        if (rowIndex >= 0 && rowIndex < state.filteredData.length && colIndex >= 0 && colIndex < state.columns.length) {
            const colKey = getColumnKey(colIndex);
            const val = state.filteredData[rowIndex][colKey];
            return Number(val) || 0;
        }
        return 0;
    });

    // Support basic functions
    // SUM(range) - e.g., SUM(A1:A5)
    expr = expr.replace(/SUM\(([A-Z])(\d+):([A-Z])(\d+)\)/g, (match, startCol, startRow, endCol, endRow) => {
        const startColIdx = startCol.charCodeAt(0) - 65;
        const startRowIdx = parseInt(startRow) - 1;
        const endRowIdx = parseInt(endRow) - 1;
        const colKey = getColumnKey(startColIdx);

        let sum = 0;
        for (let i = startRowIdx; i <= endRowIdx; i++) {
            if (i >= 0 && i < state.filteredData.length) {
                sum += Number(state.filteredData[i][colKey]) || 0;
            }
        }
        return sum;
    });

    // AVG(range)
    expr = expr.replace(/AVG\(([A-Z])(\d+):([A-Z])(\d+)\)/g, (match, startCol, startRow, endCol, endRow) => {
        const startColIdx = startCol.charCodeAt(0) - 65;
        const startRowIdx = parseInt(startRow) - 1;
        const endRowIdx = parseInt(endRow) - 1;
        const colKey = getColumnKey(startColIdx);

        let sum = 0;
        let count = 0;
        for (let i = startRowIdx; i <= endRowIdx; i++) {
            if (i >= 0 && i < state.filteredData.length) {
                sum += Number(state.filteredData[i][colKey]) || 0;
                count++;
            }
        }
        return count > 0 ? sum / count : 0;
    });

    // COUNT(range)
    expr = expr.replace(/COUNT\(([A-Z])(\d+):([A-Z])(\d+)\)/g, (match, startCol, startRow, endCol, endRow) => {
        const startRowIdx = parseInt(startRow) - 1;
        const endRowIdx = parseInt(endRow) - 1;
        let count = 0;
        for (let i = startRowIdx; i <= endRowIdx; i++) {
            if (i >= 0 && i < state.filteredData.length) count++;
        }
        return count;
    });

    // MIN(range)
    expr = expr.replace(/MIN\(([A-Z])(\d+):([A-Z])(\d+)\)/g, (match, startCol, startRow, endCol, endRow) => {
        const startColIdx = startCol.charCodeAt(0) - 65;
        const startRowIdx = parseInt(startRow) - 1;
        const endRowIdx = parseInt(endRow) - 1;
        const colKey = getColumnKey(startColIdx);

        let min = Infinity;
        for (let i = startRowIdx; i <= endRowIdx; i++) {
            if (i >= 0 && i < state.filteredData.length) {
                const val = Number(state.filteredData[i][colKey]) || 0;
                if (val < min) min = val;
            }
        }
        return min === Infinity ? 0 : min;
    });

    // MAX(range)
    expr = expr.replace(/MAX\(([A-Z])(\d+):([A-Z])(\d+)\)/g, (match, startCol, startRow, endCol, endRow) => {
        const startColIdx = startCol.charCodeAt(0) - 65;
        const startRowIdx = parseInt(startRow) - 1;
        const endRowIdx = parseInt(endRow) - 1;
        const colKey = getColumnKey(startColIdx);

        let max = -Infinity;
        for (let i = startRowIdx; i <= endRowIdx; i++) {
            if (i >= 0 && i < state.filteredData.length) {
                const val = Number(state.filteredData[i][colKey]) || 0;
                if (val > max) max = val;
            }
        }
        return max === -Infinity ? 0 : max;
    });

    // Safe evaluation
    try {
        // eslint-disable-next-line no-new-func
        const result = new Function('return ' + expr)();
        return typeof result === 'number' ? result : 0;
    } catch (e) {
        throw new Error('Invalid formula');
    }
}

// Recalculate all stored formulas
function recalculateAllFormulas() {
    Object.keys(state.formulaData).forEach(key => {
        const [rowIndex, colKey] = key.split('|');
        const formula = state.formulaData[key];
        try {
            const result = evaluateFormula(formula, parseInt(rowIndex), colKey);
            state.filteredData[parseInt(rowIndex)][colKey] = result;
        } catch (e) {
            // Keep previous value on error
        }
    });
}

// Check if a cell has a formula
function cellHasFormula(rowIndex, colKey) {
    return !!state.formulaData[`${rowIndex}|${colKey}`];
}

// Get formula display for a cell
function getCellFormula(rowIndex, colKey) {
    return state.formulaData[`${rowIndex}|${colKey}`] || null;
}

// END: REAL-TIME FORMULA BAR

// ============================================================
// FEATURE: SPARKLINES / MINI CHARTS IN CELLS
// Renders tiny inline SVG charts inside table cells
// Supports: Line, Bar, Area charts with trend indicators
// ============================================================

// Generate a sparkline SVG for a data array
function generateSparkline(data, options = {}) {
    const {
        width = 100,
        height = 30,
        type = 'line', // 'line', 'bar', 'area'
        color = '#4f46e5',
        fillColor = 'rgba(79, 70, 229, 0.1)',
        strokeWidth = 2,
        showDots = false
    } = options;

    if (!data || data.length === 0) return '';

    const min = Math.min(...data);
    const max = Math.max(...data);
    const range = max - min || 1;

    const padding = 2;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;

    const points = data.map((val, i) => {
        const x = padding + (i / (data.length - 1)) * chartWidth;
        const y = padding + chartHeight - ((val - min) / range) * chartHeight;
        return { x, y, val };
    });

    let svg = '';

    if (type === 'line') {
        const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
        svg = `
            <svg class="sparkline-svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
                <path d="${pathD}" fill="none" stroke="${color}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round"/>
                ${showDots ? points.map(p => `<circle cx="${p.x}" cy="${p.y}" r="2" fill="${color}"/>`).join('') : ''}
            </svg>
        `;
    } else if (type === 'area') {
        const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
        const areaD = `${pathD} L ${points[points.length - 1].x} ${height - padding} L ${points[0].x} ${height - padding} Z`;
        svg = `
            <svg class="sparkline-svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
                <path d="${areaD}" fill="${fillColor}" stroke="none"/>
                <path d="${pathD}" fill="none" stroke="${color}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
        `;
    } else if (type === 'bar') {
        const barWidth = chartWidth / data.length * 0.7;
        const barGap = chartWidth / data.length * 0.3;
        svg = `
            <svg class="sparkline-svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
                ${points.map((p, i) => {
                    const barHeight = ((p.val - min) / range) * chartHeight;
                    const bx = padding + i * (barWidth + barGap / data.length);
                    const by = padding + chartHeight - barHeight;
                    return `<rect x="${bx}" y="${by}" width="${barWidth}" height="${barHeight}" fill="${color}" rx="1" opacity="0.8"/>`;
                }).join('')}
            </svg>
        `;
    }

    return svg;
}

// Calculate trend percentage and direction
function calculateTrend(data) {
    if (!data || data.length < 2) return { pct: 0, direction: 'neutral' };

    const first = data[0];
    const last = data[data.length - 1];
    const change = last - first;
    const pct = first !== 0 ? (change / first) * 100 : 0;

    let direction = 'neutral';
    if (pct > 1) direction = 'up';
    else if (pct < -1) direction = 'down';

    return { pct: Math.abs(pct).toFixed(1), direction };
}

// Render sparkline cell content
function renderSparklineCell(data, currentValue) {
    if (!data || !Array.isArray(data)) return '<span class="cell-number">-</span>';

    const trend = calculateTrend(data);
    const sparklineSvg = generateSparkline(data, {
        type: 'area',
        color: trend.direction === 'up' ? '#059669' : trend.direction === 'down' ? '#dc2626' : '#6b7280',
        fillColor: trend.direction === 'up' ? 'rgba(5, 150, 105, 0.1)' : trend.direction === 'down' ? 'rgba(220, 38, 38, 0.1)' : 'rgba(107, 114, 128, 0.1)'
    });

    const trendIcon = trend.direction === 'up' 
        ? '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18"/></svg>'
        : trend.direction === 'down'
        ? '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"/></svg>'
        : '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14"/></svg>';

    return `
        <div class="sparkline-container">
            ${sparklineSvg}
            <div>
                <div class="sparkline-value">${formatCurrency(currentValue)}</div>
                <div class="sparkline-trend ${trend.direction}">
                    ${trendIcon}
                    ${trend.pct}%
                </div>
            </div>
        </div>
    `;
}

// Create sparkline tooltip
function createSparklineTooltip(data, x, y) {
    let tooltip = document.getElementById('sparklineTooltip');
    if (!tooltip) {
        tooltip = document.createElement('div');
        tooltip.id = 'sparklineTooltip';
        tooltip.className = 'sparkline-tooltip';
        document.body.appendChild(tooltip);
    }

    const min = Math.min(...data);
    const max = Math.max(...data);
    const avg = (data.reduce((a, b) => a + b, 0) / data.length).toFixed(0);

    tooltip.innerHTML = `
        <div>Min: ${formatCurrency(min)}</div>
        <div>Max: ${formatCurrency(max)}</div>
        <div>Avg: ${formatCurrency(avg)}</div>
        <div>Points: ${data.length}</div>
    `;

    tooltip.style.left = x + 'px';
    tooltip.style.top = (y - 80) + 'px';
    tooltip.classList.add('visible');
}

function hideSparklineTooltip() {
    const tooltip = document.getElementById('sparklineTooltip');
    if (tooltip) tooltip.classList.remove('visible');
}

// END: SPARKLINES / MINI CHARTS

// ============================================================
// FEATURE: PIVOT TABLE VIEW
// Drag-and-drop pivot table with row/column fields and aggregations
// Supports: Sum, Average, Count, Min, Max
// ============================================================

// Render available fields for pivot drag-and-drop
function renderPivotAvailableFields() {
    const container = document.getElementById('pivotAvailableFields');
    if (!container) return;

    const usedFields = [...state.pivotConfig.rows, ...state.pivotConfig.cols, ...state.pivotConfig.values];
    const availableFields = state.columns.filter(c => !usedFields.includes(c.key) && c.type !== 'sparkline');

    if (availableFields.length === 0) {
        container.innerHTML = '<span style="color: var(--gray-400); font-size: 12px;">All fields are in use</span>';
        return;
    }

    container.innerHTML = availableFields.map(col => `
        <div class="pivot-field-item ${col.type === 'number' || col.type === 'currency' ? 'numeric' : ''}" 
             draggable="true" 
             data-field="${col.key}"
             ondragstart="dragPivotField(event, '${col.key}')">
            ${col.label}
        </div>
    `).join('');
}

// Drag and drop handlers
function dragPivotField(event, fieldKey) {
    event.dataTransfer.setData('text/plain', fieldKey);
    event.dataTransfer.effectAllowed = 'move';
}

function allowDrop(event) {
    event.preventDefault();
    event.currentTarget.classList.add('drag-over');
}

// Remove drag-over class when leaving
$(document).on('dragleave', '.pivot-dropzone', function(e) {
    if (!$(this).has(e.relatedTarget).length) {
        $(this).removeClass('drag-over');
    }
});

$(document).on('drop', '.pivot-dropzone', function(e) {
    $(this).removeClass('drag-over');
});

function dropPivotField(event, zone) {
    event.preventDefault();
    event.currentTarget.classList.remove('drag-over');

    const fieldKey = event.dataTransfer.getData('text/plain');
    if (!fieldKey) return;

    const col = state.columns.find(c => c.key === fieldKey);
    if (!col) return;

    // Remove from other zones if present
    state.pivotConfig.rows = state.pivotConfig.rows.filter(k => k !== fieldKey);
    state.pivotConfig.cols = state.pivotConfig.cols.filter(k => k !== fieldKey);
    state.pivotConfig.values = state.pivotConfig.values.filter(k => k !== fieldKey);

    // Add to new zone
    if (zone === 'values' && col.type !== 'number' && col.type !== 'currency') {
        showToast('Only numeric fields can be used as values', 'warning');
        return;
    }

    state.pivotConfig[zone].push(fieldKey);

    renderPivotDropzones();
    renderPivotAvailableFields();
}

// Remove field from pivot zone
function removePivotField(zone, fieldKey) {
    state.pivotConfig[zone] = state.pivotConfig[zone].filter(k => k !== fieldKey);
    renderPivotDropzones();
    renderPivotAvailableFields();
}

// Render pivot dropzones
function renderPivotDropzones() {
    const rowsZone = document.getElementById('pivotRows');
    const colsZone = document.getElementById('pivotCols');
    const valuesZone = document.getElementById('pivotValues');

    renderDropzoneContent(rowsZone, state.pivotConfig.rows, 'rows');
    renderDropzoneContent(colsZone, state.pivotConfig.cols, 'cols');
    renderDropzoneContent(valuesZone, state.pivotConfig.values, 'values');
}

function renderDropzoneContent(zone, fields, zoneName) {
    if (fields.length === 0) {
        const placeholders = {
            rows: 'Drag columns here',
            cols: 'Drag columns here',
            values: 'Drag numeric columns here'
        };
        zone.innerHTML = `<span class="pivot-placeholder">${placeholders[zoneName]}</span>`;
        return;
    }

    zone.innerHTML = fields.map(fieldKey => {
        const col = state.columns.find(c => c.key === fieldKey);
        if (!col) return '';
        return `
            <div class="pivot-field-chip">
                ${col.label}
                <svg class="remove-chip" onclick="removePivotField('${zoneName}', '${fieldKey}')" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
            </div>
        `;
    }).join('');
}

// Generate pivot table
function generatePivot() {
    const { rows, cols, values, aggregation } = state.pivotConfig;

    if (values.length === 0) {
        showToast('Please add at least one value field', 'error');
        return;
    }

    if (rows.length === 0 && cols.length === 0) {
        showToast('Please add at least one row or column field', 'error');
        return;
    }

    // Build pivot data structure
    const pivotData = {};
    const colKeys = new Set();
    const rowKeys = new Set();

    state.filteredData.forEach(row => {
        const rowKey = rows.map(r => row[r]).join(' | ') || 'Total';
        const colKey = cols.map(c => row[c]).join(' | ') || 'Total';

        rowKeys.add(rowKey);
        colKeys.add(colKey);

        if (!pivotData[rowKey]) pivotData[rowKey] = {};
        if (!pivotData[rowKey][colKey]) pivotData[rowKey][colKey] = [];

        values.forEach(v => {
            pivotData[rowKey][colKey].push(Number(row[v]) || 0);
        });
    });

    // Aggregate values
    const aggregatedData = {};
    rowKeys.forEach(rk => {
        aggregatedData[rk] = {};
        colKeys.forEach(ck => {
            const vals = pivotData[rk]?.[ck] || [0];

            switch (aggregation) {
                case 'sum':
                    aggregatedData[rk][ck] = vals.reduce((a, b) => a + b, 0);
                    break;
                case 'avg':
                    aggregatedData[rk][ck] = vals.reduce((a, b) => a + b, 0) / vals.length;
                    break;
                case 'count':
                    aggregatedData[rk][ck] = vals.length;
                    break;
                case 'min':
                    aggregatedData[rk][ck] = Math.min(...vals);
                    break;
                case 'max':
                    aggregatedData[rk][ck] = Math.max(...vals);
                    break;
                default:
                    aggregatedData[rk][ck] = vals.reduce((a, b) => a + b, 0);
            }
        });
    });

    state.pivotResult = {
        rowKeys: Array.from(rowKeys).sort(),
        colKeys: Array.from(colKeys).sort(),
        data: aggregatedData,
        values: values,
        aggregation: aggregation
    };

    renderPivotTable();
    showToast('Pivot table generated', 'success');
}

// Render pivot table result
function renderPivotTable() {
    if (!state.pivotResult) return;

    const { rowKeys, colKeys, data, values, aggregation } = state.pivotResult;
    const thead = document.getElementById('pivotTableHead');
    const tbody = document.getElementById('pivotTableBody');

    // Build header
    let headerHtml = '<tr>';
    headerHtml += `<th>${state.columns.find(c => c.key === state.pivotConfig.rows[0])?.label || 'Row'}</th>`;

    colKeys.forEach(ck => {
        headerHtml += `<th>${ck}</th>`;
    });

    headerHtml += '<th>Total</th></tr>';
    thead.innerHTML = headerHtml;

    // Build body
    let bodyHtml = '';

    rowKeys.forEach(rk => {
        bodyHtml += '<tr>';
        bodyHtml += `<td style="font-weight: 600;">${rk}</td>`;

        let rowTotal = 0;
        colKeys.forEach(ck => {
            const val = data[rk]?.[ck] || 0;
            rowTotal += val;
            const valCol = state.columns.find(c => c.key === values[0]);
            const displayVal = valCol && (valCol.type === 'currency' || valCol.type === 'number') 
                ? formatNumber(val, valCol.type === 'currency' ? 0 : 2) 
                : val;
            bodyHtml += `<td>${displayVal}</td>`;
        });

        const totalCol = state.columns.find(c => c.key === values[0]);
        const totalDisplay = totalCol && totalCol.type === 'currency' 
            ? formatNumber(rowTotal, 0) 
            : formatNumber(rowTotal, 2);
        bodyHtml += `<td style="font-weight: 700; background: var(--primary-light);">${totalDisplay}</td>`;
        bodyHtml += '</tr>';
    });

    // Grand total row
    bodyHtml += '<tr class="pivot-grand-total">';
    bodyHtml += '<td>Grand Total</td>';

    let grandTotal = 0;
    colKeys.forEach(ck => {
        let colTotal = 0;
        rowKeys.forEach(rk => {
            colTotal += data[rk]?.[ck] || 0;
        });
        grandTotal += colTotal;
        const totalCol = state.columns.find(c => c.key === values[0]);
        const displayVal = totalCol && totalCol.type === 'currency' 
            ? formatNumber(colTotal, 0) 
            : formatNumber(colTotal, 2);
        bodyHtml += `<td>${displayVal}</td>`;
    });

    const grandTotalCol = state.columns.find(c => c.key === values[0]);
    const grandTotalDisplay = grandTotalCol && grandTotalCol.type === 'currency' 
        ? formatNumber(grandTotal, 0) 
        : formatNumber(grandTotal, 2);
    bodyHtml += `<td>${grandTotalDisplay}</td>`;
    bodyHtml += '</tr>';

    tbody.innerHTML = bodyHtml;
}

// Clear pivot configuration
function clearPivot() {
    state.pivotConfig = {
        rows: [],
        cols: [],
        values: [],
        aggregation: 'sum'
    };
    state.pivotResult = null;

    renderPivotDropzones();
    renderPivotAvailableFields();

    document.getElementById('pivotTableHead').innerHTML = '';
    document.getElementById('pivotTableBody').innerHTML = '';

    showToast('Pivot cleared', 'info');
}

// Update pivot when aggregation changes
function updatePivot() {
    if (state.pivotResult) {
        generatePivot();
    }
}

// END: PIVOT TABLE VIEW

// ============================================================
// MAIN RENDERING FUNCTIONS
// Renders table header, body, pagination, footer stats, and selection bar
// ============================================================

function render() {
    if (state.currentView === 'pivot') {
        if (state.pivotResult) {
            renderPivotTable();
        }
        return;
    }

    renderHeader();
    renderBody();
    renderPagination();
    renderFooterStats();
    renderSelectionBar();
}

function renderHeader() {
    const thead = document.getElementById('tableHead');
    const tr = document.createElement('tr');

    // Checkbox column
    const thCheckbox = document.createElement('th');
    thCheckbox.style.width = '40px';
    thCheckbox.innerHTML = `
        <div class="checkbox-wrapper">
            <input type="checkbox" id="selectAll" ${isAllSelected() ? 'checked' : ''} onchange="toggleSelectAll()">
        </div>
    `;
    tr.appendChild(thCheckbox);

    state.columns.forEach(col => {
        const th = document.createElement('th');
        th.className = col.sortable ? 'sortable' : '';
        if (state.sortColumn === col.key) {
            th.classList.add(state.sortDirection === 'asc' ? 'sort-asc' : 'sort-desc');
        }

        th.innerHTML = `
            <span>${col.label}</span>
            ${col.sortable ? `<svg class="sort-icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M18 15l-6-6-6 6"/></svg>` : ''}
        `;

        if (col.sortable) {
            th.onclick = () => handleSort(col.key);
        }

        tr.appendChild(th);
    });

    thead.innerHTML = '';
    thead.appendChild(tr);
}

function renderBody() {
    const tbody = document.getElementById('tableBody');
    const emptyState = document.getElementById('emptyState');

    if (state.filteredData.length === 0) {
        tbody.innerHTML = '';
        emptyState.style.display = 'block';
        return;
    }

    emptyState.style.display = 'none';
    tbody.innerHTML = '';

    const start = (state.currentPage - 1) * state.pageSize;
    const end = start + state.pageSize;
    const pageData = state.filteredData.slice(start, end);

    pageData.forEach((row, idx) => {
        const actualIndex = start + idx;
        const tr = document.createElement('tr');
        tr.className = state.selectedRows.has(actualIndex) ? 'selected' : '';

        // Checkbox
        const tdCheckbox = document.createElement('td');
        tdCheckbox.innerHTML = `
            <div class="checkbox-wrapper">
                <input type="checkbox" ${state.selectedRows.has(actualIndex) ? 'checked' : ''} onchange="toggleRowSelection(${actualIndex})">
            </div>
        `;
        tr.appendChild(tdCheckbox);

        state.columns.forEach(col => {
            const td = document.createElement('td');
            td.setAttribute('data-row', actualIndex);
            td.setAttribute('data-col', col.key);

            // Check if cell has formula
            const hasFormula = cellHasFormula(actualIndex, col.key);
            const formula = getCellFormula(actualIndex, col.key);

            if (col.type === 'sparkline') {
                td.className = 'sparkline-cell';
                const sparklineData = row[col.key];
                const currentValue = row['salary'] || row['performance'] || 0; // Use related numeric value
                td.innerHTML = renderSparklineCell(sparklineData, currentValue);

                // Add hover tooltip
                if (sparklineData && Array.isArray(sparklineData)) {
                    td.addEventListener('mouseenter', (e) => {
                        createSparklineTooltip(sparklineData, e.clientX, e.clientY);
                    });
                    td.addEventListener('mouseleave', hideSparklineTooltip);
                }
            } else if (col.type === 'currency') {
                td.className = 'cell-currency';
                td.textContent = formatCurrency(row[col.key]);
                if (hasFormula) {
                    td.innerHTML += `<div class="formula-result" title="${formula}"><svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg></div>`;
                }
            } else if (col.type === 'number') {
                td.className = 'cell-number';
                td.textContent = formatNumber(row[col.key]);
                if (hasFormula) {
                    td.innerHTML += `<div class="formula-result" title="${formula}"><svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg></div>`;
                }
            } else if (col.type === 'status') {
                td.innerHTML = renderStatusBadge(row[col.key]);
            } else if (col.type === 'date') {
                td.textContent = formatDate(row[col.key]);
            } else {
                td.textContent = row[col.key] !== null && row[col.key] !== undefined ? row[col.key] : '';
            }

            // Make cell editable on double click
            if (col.editable && col.type !== 'sparkline') {
                td.style.cursor = 'pointer';
                td.ondblclick = (e) => {
                    e.stopPropagation();
                    startCellEdit(actualIndex, col.key);
                };
            }

            tr.appendChild(td);
        });

        // Row click for selection (not on checkboxes or editable cells)
        tr.addEventListener('click', (e) => {
            if (e.target.type !== 'checkbox' && !e.target.closest('td.editing-cell')) {
                toggleRowSelection(actualIndex);
            }
        });

        tbody.appendChild(tr);
    });
}

function renderPagination() {
    const totalPages = Math.ceil(state.filteredData.length / state.pageSize) || 1;
    const info = document.getElementById('paginationInfo');
    const start = state.filteredData.length === 0 ? 0 : (state.currentPage - 1) * state.pageSize + 1;
    const end = Math.min(state.currentPage * state.pageSize, state.filteredData.length);

    info.innerHTML = `Showing <strong>${start}</strong> to <strong>${end}</strong> of <strong>${state.filteredData.length}</strong> results`;

    const controls = document.getElementById('paginationControls');
    let html = '';

    // Previous
    html += `<button class="page-btn" onclick="goToPage(${state.currentPage - 1})" ${state.currentPage === 1 ? 'disabled' : ''}>
        <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
    </button>`;

    // Page numbers
    const maxVisible = 5;
    let startPage = Math.max(1, state.currentPage - Math.floor(maxVisible / 2));
    let endPage = Math.min(totalPages, startPage + maxVisible - 1);

    if (endPage - startPage < maxVisible - 1) {
        startPage = Math.max(1, endPage - maxVisible + 1);
    }

    if (startPage > 1) {
        html += `<button class="page-btn" onclick="goToPage(1)">1</button>`;
        if (startPage > 2) html += `<span class="page-btn" style="cursor: default;">...</span>`;
    }

    for (let i = startPage; i <= endPage; i++) {
        html += `<button class="page-btn ${i === state.currentPage ? 'active' : ''}" onclick="goToPage(${i})">${i}</button>`;
    }

    if (endPage < totalPages) {
        if (endPage < totalPages - 1) html += `<span class="page-btn" style="cursor: default;">...</span>`;
        html += `<button class="page-btn" onclick="goToPage(${totalPages})">${totalPages}</button>`;
    }

    // Next
    html += `<button class="page-btn" onclick="goToPage(${state.currentPage + 1})" ${state.currentPage === totalPages ? 'disabled' : ''}>
        <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
    </button>`;

    controls.innerHTML = html;
}

function renderFooterStats() {
    const container = document.getElementById('footerStats');

    if (state.filteredData.length === 0) {
        container.innerHTML = '';
        return;
    }

    const numericColumns = state.columns.filter(col => col.type === 'number' || col.type === 'currency');

    if (numericColumns.length === 0) {
        container.innerHTML = `
            <div class="stat-card animate-in">
                <div class="stat-label">Total Rows</div>
                <div class="stat-value">${state.filteredData.length}</div>
                <div class="stat-sub">Filtered from ${state.data.length} total</div>
            </div>
        `;
        return;
    }

    let html = '';

    numericColumns.forEach(col => {
        const values = state.filteredData.map(row => Number(row[col.key]) || 0);
        const sum = values.reduce((a, b) => a + b, 0);
        const avg = sum / values.length;
        const max = Math.max(...values);
        const min = Math.min(...values);

        html += `
            <div class="stat-card animate-in">
                <div class="stat-label">${col.label} Statistics</div>
                <div class="stat-value">${col.type === 'currency' ? formatCurrency(avg) : formatNumber(avg, 2)}</div>
                <div class="stat-sub">Avg | Sum: ${col.type === 'currency' ? formatCurrency(sum) : formatNumber(sum)} | Min: ${col.type === 'currency' ? formatCurrency(min) : formatNumber(min)} | Max: ${col.type === 'currency' ? formatCurrency(max) : formatNumber(max)}</div>
            </div>
        `;
    });

    container.innerHTML = html;
}

function renderSelectionBar() {
    const bar = document.getElementById('selectionBar');
    const info = document.getElementById('selectionInfo');

    if (state.selectedRows.size > 0) {
        bar.classList.add('active');
        info.textContent = `${state.selectedRows.size} row${state.selectedRows.size > 1 ? 's' : ''} selected`;
    } else {
        bar.classList.remove('active');
    }
}

// Close modal on overlay click
document.getElementById('importModal').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeImportModal();
});

// Initialize when DOM is ready
$(document).ready(function() {
    init();
});