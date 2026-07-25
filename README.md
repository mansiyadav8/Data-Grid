# Advanced Data Grid

A powerful, browser-based data grid application featuring a real-time formula bar, inline sparklines, drag-and-drop pivot tables, and full CRUD operations. Built with vanilla JavaScript and modern CSS — no build step required.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Vanilla JS](https://img.shields.io/badge/vanilla-js-ff69b4.svg)

---

## ✨ Features

### 📊 Table View
- **Sortable Columns** — Click any column header to sort ascending/descending
- **Global Search** — Real-time search across all columns
- **Quick Filters** — One-click status filtering with animated toggle tags
- **Row Selection** — Checkbox-based multi-select with bulk delete
- **Pagination** — Configurable page sizes (10, 25, 50, 100)
- **Footer Statistics** — Auto-calculated averages, sums, min/max for numeric columns

### 🧮 Real-Time Formula Bar
- **Excel-style editing** — Double-click any numeric cell to edit via the formula bar
- **Cell References** — Use `=A1+B2` syntax to reference other cells
- **Range Functions** — Supports `SUM()`, `AVG()`, `COUNT()`, `MIN()`, `MAX()` over ranges like `A1:A10`
- **Live Recalculation** — All dependent formulas update automatically when data changes
- **Keyboard Shortcuts** — `Enter` to confirm, `Escape` to cancel

### 📈 Sparklines / Mini Charts
- **Inline Visualization** — Historical data arrays render as tiny SVG area charts inside cells
- **Trend Indicators** — Automatic up/down/neutral badges with percentage change
- **Hover Tooltips** — Mouse over sparklines to see min, max, average, and data point count
- **Color Coding** — Green for upward trends, red for downward, gray for neutral

### 🔄 Pivot Table View
- **Drag & Drop** — Intuitively drag fields into Row, Column, and Values zones
- **5 Aggregation Modes** — Sum, Average, Count, Min, Max
- **Grand Totals** — Automatic row totals, column totals, and grand total
- **Responsive Layout** — Clean grid-based pivot configuration panel

### 📤 Import / Export
- **JSON Import** — Paste any JSON array to load custom data
- **JSON Export** — Export all filtered rows or only selected rows
- **Validation** — Built-in JSON parsing with helpful error messages

---

## 🚀 Quick Start

No installation or build process required.

```bash
# Clone or download the files, then simply open in your browser
open index.html
```

### File Structure

```
.
├── index.html      # Application shell & layout
├── style.css       # All styling, CSS variables, responsive breakpoints
├── script.js       # State management, rendering engine, formula parser
└── README.md       # This file
```

---

## 📖 Usage Guide

### Table View (Default)
1. **Sorting**: Click any column header. Click again to reverse direction.
2. **Searching**: Type in the "Search all columns..." box to filter in real time.
3. **Quick Filters**: Click status badges (e.g., "Active", "Probation") above the table to filter by status.
4. **Selecting Rows**: Click the checkbox on the left, or click anywhere on the row. Use the header checkbox to select all on the current page.
5. **Deleting**: Select rows and click "Delete Selected" in the selection bar that appears.

### Formula Bar
1. **Double-click** any editable numeric or text cell.
2. The formula bar activates showing the cell reference (e.g., `A1`, `B5`).
3. Enter a value directly, or start with `=` to write a formula.
4. Press **Enter** or click the checkmark to confirm. Press **Escape** or click the X to cancel.

#### Formula Examples
| Formula | Description |
|---------|-------------|
| `=B2+C2` | Add two cell values |
| `=SUM(A1:A10)` | Sum a range |
| `=AVG(D5:D20)` | Average of a range |
| `=COUNT(A1:A5)` | Count rows in range |
| `=MIN(B1:B10)` | Minimum value |
| `=MAX(B1:B10)` | Maximum value |

> **Note**: Cell references use the format `ColumnLetter` + `RowNumber` (1-indexed). Columns map to your data fields from left to right (A, B, C...).

### Pivot Table
1. Click the **"Pivot View"** tab at the top.
2. **Drag fields** from "Available Fields" into:
   - **Row Fields** — Categories for rows
   - **Column Fields** — Categories for columns
   - **Values** — Numeric fields to aggregate (only numeric fields allowed)
3. Select an **Aggregation** from the dropdown.
4. Click **"Generate Pivot"**.
5. View the resulting cross-tabulation with totals.

### Sparklines
If your data includes array properties (e.g., `salesHistory: [85000, 92000, ...]`), they automatically render as inline area charts with trend percentages. Hover over the chart to see detailed statistics.

### Importing Data
1. Click **"Import JSON"**.
2. Paste a JSON array of objects. Example:
   ```json
   [
     {
       "name": "Jane Doe",
       "email": "jane@example.com",
       "department": "Engineering",
       "salary": 95000,
       "status": "Active"
     }
   ]
   ```
3. Click **"Import Data"**.

The app automatically infers column types:
- **Currency**: Keys containing `salary`, `price`, `cost`, `amount`, `budget`, `revenue`
- **Date**: Values parseable as dates
- **Status**: Keys containing `status`, `state`, `phase`, `priority`
- **Sparkline**: Keys containing `history` or `trend`
- **Number**: All numeric values
- **Text**: Everything else

---

## 🛠️ Technical Details

### State Architecture
The entire application state is managed in a single `state` object:

```javascript
state = {
  data: [],              // Original dataset
  filteredData: [],      // After search/filters
  columns: [],           // Inferred column schema
  selectedRows: Set,     // Indices of selected rows
  currentPage: 1,
  pageSize: 10,
  sortColumn: null,
  sortDirection: 'asc',
  formulaData: {},       // Stored formulas by "row|col" key
  pivotConfig: { rows: [], cols: [], values: [], aggregation: 'sum' },
  pivotResult: null
};
```

### Formula Engine
The formula parser uses regex substitution to:
1. Replace cell references (`A1`, `B2`) with actual data values
2. Replace range functions (`SUM(A1:A5)`) with computed aggregates
3. Safely evaluate the resulting expression via a scoped `Function`

All formulas are recalculated automatically when any cell changes.

### Styling
- **CSS Variables** for theming (colors, shadows, radii, transitions)
- **CSS Grid & Flexbox** for layouts
- **Sticky header** on the table for long datasets
- **Responsive breakpoints** at 1024px and 768px

---

## 🌐 Browser Support

- Chrome / Edge (latest)
- Firefox (latest)
- Safari (latest)

Requires ES6+ support (spread operator, arrow functions, template literals).

---

## 📝 License

MIT License — feel free to use, modify, and distribute.

---

## 🙋 Tips

- The sample dataset includes 20 employee records with `salesHistory` arrays to demonstrate sparklines immediately.
- Formulas reference the **filtered** data view, so sorting and filtering do not break cell references.
- Exporting with rows selected exports only those rows; exporting with nothing selected exports the full filtered dataset.
