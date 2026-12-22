import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Coins,
  TrendingUp,
  TrendingDown,
  Plus,
  Minus,
  Trash2,
  Download,
  Upload,
  Sun,
  Moon,
  Languages,
  Calendar,
  ArrowUpDown,
  Info,
  Check,
  X,
  FileJson,
  FileSpreadsheet,
  RefreshCw,
  Wallet,
  Scale,
  DollarSign,
  History,
} from 'lucide-react';

// ==========================================
// TRANSLATIONS (VN / EN)
// ==========================================
const translations = {
  vn: {
    appTitle: 'Theo dõi Đầu tư Vàng',
    appSubtitle: 'Quản lý danh mục & tính lãi/lỗ theo thời gian thực',
    marketPriceTitle: 'Giá vàng thị trường hiện tại (VNĐ/chỉ)',
    marketPriceHint:
      'Cập nhật giá mỗi ngày để tự động tính lại Lãi/Lỗ chưa ghi nhận',
    updatePrice: 'Áp dụng',
    priceUpdated: 'Đã cập nhật giá thị trường!',
    totalGoldHeld: 'Tổng vàng đang giữ',
    unitChi: 'chỉ',
    avgBuyPrice: 'Giá trung bình mua',
    currentMarketPrice: 'Giá thị trường hiện tại',
    unrealizedPnl: 'Lãi/Lỗ chưa ghi nhận',
    realizedPnl: 'Lãi/Lỗ đã ghi nhận',
    realizedPnlTooltip:
      'Tính theo công thức: Σ ((Giá bán - Giá TB mua hiện tại) × SL bán). Giá trị này tự động cập nhật khi Giá TB mua thay đổi.',
    totalLifetimePnl: 'Tổng Lãi/Lỗ (Tích lũy)',
    totalInvested: 'Tổng vốn đang giữ',
    marketValue: 'Giá trị thị trường',
    addTransaction: 'Thêm Giao Dịch Mới',
    buy: 'Mua vào',
    sell: 'Bán ra',
    quantity: 'Số lượng (chỉ)',
    quantityPlaceholder: 'VD: 1.5',
    pricePerChi: 'Giá giao dịch (VNĐ/chỉ)',
    pricePlaceholder: 'VD: 8,500,000',
    date: 'Ngày giao dịch',
    note: 'Ghi chú (tùy chọn)',
    notePlaceholder: 'VD: Mua SJC tại tiệm...',
    confirmBuy: 'Xác nhận MUA',
    confirmSell: 'Xác nhận BÁN',
    livePreviewTitle: 'Xem trước thay đổi (Trước khi xác nhận)',
    previewSubtitle: 'Số liệu sẽ được cập nhật nếu bạn thực hiện giao dịch này',
    newAvgPrice: 'Giá TB mua mới',
    newTotalGold: 'Tổng vàng sau GD',
    newUnrealizedPnl: 'Lãi/Lỗ chưa ghi nhận mới',
    txRealizedPnl: 'Lãi/Lỗ từ GD bán này',
    newTotalRealizedPnl: 'Tổng Lãi/Lỗ đã ghi nhận mới',
    current: 'Hiện tại',
    after: 'Sau GD',
    insufficientGold: 'Số lượng bán vượt quá số vàng hiện có!',
    enterValidNumbers: 'Nhập số lượng và giá hợp lệ để xem trước...',
    historyTitle: 'Lịch sử Giao dịch',
    searchPlaceholder: 'Tìm theo ghi chú...',
    all: 'Tất cả',
    colDate: 'Ngày',
    colType: 'Loại',
    colQty: 'SL (chỉ)',
    colPrice: 'Giá (VNĐ/chỉ)',
    colTotal: 'Tổng giá trị',
    colPnl: 'Lãi/Lỗ',
    colNote: 'Ghi chú',
    colActions: 'Xóa',
    noTransactions:
      'Chưa có giao dịch nào. Hãy thêm giao dịch đầu tiên của bạn!',
    deleteConfirm: 'Xác nhận xóa?',
    yes: 'Xóa',
    no: 'Hủy',
    exportJson: 'Sao lưu JSON',
    importJson: 'Khôi phục JSON',
    exportCsv: 'Xuất CSV',
    importSuccess: 'Khôi phục dữ liệu thành công!',
    importError:
      'Tệp không hợp lệ. Vui lòng chọn tệp JSON sao lưu đúng định dạng.',
    loadSample: 'Tải dữ liệu mẫu',
    clearAll: 'Xóa tất cả',
    clearAllConfirm: 'Xóa toàn bộ lịch sử giao dịch?',
    totalTx: 'giao dịch',
    avgFormulaHint: 'Trung bình gia quyền của tất cả các lệnh Mua',
    profit: 'Lãi',
    loss: 'Lỗ',
    breakeven: 'Hòa vốn',
  },
  en: {
    appTitle: 'Gold Investment Tracker',
    appSubtitle: 'Real-time portfolio management & PnL tracking',
    marketPriceTitle: 'Current Market Gold Price (VNĐ/chỉ)',
    marketPriceHint: 'Update daily to automatically recalculate Unrealized PnL',
    updatePrice: 'Apply',
    priceUpdated: 'Market price updated!',
    totalGoldHeld: 'Total Gold Held',
    unitChi: 'chỉ',
    avgBuyPrice: 'Average Buy Price',
    currentMarketPrice: 'Current Market Price',
    unrealizedPnl: 'Unrealized Lifetime PnL',
    realizedPnl: 'Realized PnL',
    realizedPnlTooltip:
      'Calculated dynamically: Σ ((Sell Price - Current Avg Buy Price) × Sell Qty). Updates whenever Avg Buy Price changes.',
    totalLifetimePnl: 'Total Lifetime PnL',
    totalInvested: 'Cost Basis (Held)',
    marketValue: 'Current Value',
    addTransaction: 'Add New Transaction',
    buy: 'Buy',
    sell: 'Sell',
    quantity: 'Quantity (chỉ)',
    quantityPlaceholder: 'e.g. 1.5',
    pricePerChi: 'Price (VNĐ/chỉ)',
    pricePlaceholder: 'e.g. 8,500,000',
    date: 'Date',
    note: 'Note (optional)',
    notePlaceholder: 'e.g. Bought SJC bar...',
    confirmBuy: 'Confirm BUY',
    confirmSell: 'Confirm SELL',
    livePreviewTitle: 'Live Preview (Before Confirming)',
    previewSubtitle:
      'Projected portfolio metrics if you confirm this transaction',
    newAvgPrice: 'New Avg Buy Price',
    newTotalGold: 'New Total Gold Held',
    newUnrealizedPnl: 'New Unrealized PnL',
    txRealizedPnl: 'Realized PnL (This Sell)',
    newTotalRealizedPnl: 'New Total Realized PnL',
    current: 'Current',
    after: 'Projected',
    insufficientGold: 'Sell quantity exceeds total gold held!',
    enterValidNumbers: 'Enter valid quantity and price to preview...',
    historyTitle: 'Transaction History',
    searchPlaceholder: 'Search notes...',
    all: 'All',
    colDate: 'Date',
    colType: 'Type',
    colQty: 'Qty (chỉ)',
    colPrice: 'Price (VNĐ/chỉ)',
    colTotal: 'Total Value',
    colPnl: 'PnL',
    colNote: 'Note',
    colActions: 'Del',
    noTransactions: 'No transactions yet. Add your first gold transaction!',
    deleteConfirm: 'Confirm?',
    yes: 'Delete',
    no: 'Cancel',
    exportJson: 'Backup JSON',
    importJson: 'Import JSON',
    exportCsv: 'Export CSV',
    importSuccess: 'Data imported successfully!',
    importError: 'Invalid file format. Please select a valid JSON backup.',
    loadSample: 'Load Sample Data',
    clearAll: 'Clear All',
    clearAllConfirm: 'Clear all transactions?',
    totalTx: 'transactions',
    avgFormulaHint: 'Weighted average of all Buy transactions',
    profit: 'Profit',
    loss: 'Loss',
    breakeven: 'Breakeven',
  },
};

// ==========================================
// HELPER FUNCTIONS
// ==========================================
const formatVND = (val, showSign = false) => {
  if (isNaN(val) || !isFinite(val)) return '0 ₫';
  const rounded = Math.round(val);
  const absFormatted = Math.abs(rounded).toLocaleString('en-US');
  if (showSign) {
    if (rounded > 0) return `+${absFormatted} ₫`;
    if (rounded < 0) return `-${absFormatted} ₫`;
    return `0 ₫`;
  }
  return `${rounded < 0 ? '-' : ''}${absFormatted} ₫`;
};

const formatQty = (val) => {
  if (isNaN(val) || !isFinite(val)) return '0';
  return Number(val.toFixed(4)).toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 3,
  });
};

const parseFormattedNumber = (str) => {
  if (typeof str === 'number') return str;
  if (!str) return 0;
  const cleaned = str.toString().replace(/,/g, '').replace(/\s/g, '');
  const num = parseFloat(cleaned);
  return isNaN(num) ? 0 : num;
};

const formatNumberInput = (val) => {
  if (!val && val !== 0) return '';
  const cleaned = val.toString().replace(/[^0-9.]/g, '');
  const parts = cleaned.split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return parts.length > 1 ? `${parts[0]}.${parts[1].slice(0, 2)}` : parts[0];
};

const SAMPLE_TRANSACTIONS = [
  {
    id: 'sample-1',
    type: 'buy',
    quantity: 5,
    price: 7800000,
    date: '2026-01-15',
    note: 'SJC 9999 - Tiệm vàng Mi Hồng',
  },
  {
    id: 'sample-2',
    type: 'buy',
    quantity: 3.5,
    price: 8200000,
    date: '2026-04-10',
    note: 'Nhẫn trơn PNJ 24K',
  },
  {
    id: 'sample-3',
    type: 'sell',
    quantity: 2,
    price: 8450000,
    date: '2026-08-22',
    note: 'Chốt lời 1 phần',
  },
];

const STORAGE_KEY_TX = 'gold_tracker_transactions_v1';
const STORAGE_KEY_PRICE = 'gold_tracker_market_price_v1';
const STORAGE_KEY_LANG = 'gold_tracker_lang_v1';
const STORAGE_KEY_THEME = 'gold_tracker_theme_v1';

// Core calculation function so both main dashboard and live preview share the exact same logic
const calculatePortfolioMetrics = (txList, marketPrice) => {
  let totalBuyQty = 0;
  let totalBuyCost = 0;
  let totalSellQty = 0;

  txList.forEach((tx) => {
    const qty = Number(tx.quantity) || 0;
    const price = Number(tx.price) || 0;
    if (tx.type === 'buy') {
      totalBuyQty += qty;
      totalBuyCost += qty * price;
    } else if (tx.type === 'sell') {
      totalSellQty += qty;
    }
  });

  // Weighted Average Buy Price across all BUY transactions
  const avgBuyPrice = totalBuyQty > 0 ? totalBuyCost / totalBuyQty : 0;

  // Total Gold Held
  const totalGoldHeld = Math.max(0, totalBuyQty - totalSellQty);

  // Unrealized Lifetime PnL
  const unrealizedPnL =
    totalGoldHeld > 0 ? (marketPrice - avgBuyPrice) * totalGoldHeld : 0;
  const costBasisHeld = totalGoldHeld * avgBuyPrice;
  const marketValueHeld = totalGoldHeld * marketPrice;
  const unrealizedPnLPercent =
    costBasisHeld > 0 ? (unrealizedPnL / costBasisHeld) * 100 : 0;

  // Realized PnL using user's exact dynamic formula:
  // Sum of ((sellTx.price - avgBuyPrice) * sellTx.quantity)
  let realizedPnL = 0;
  txList.forEach((tx) => {
    if (tx.type === 'sell') {
      const qty = Number(tx.quantity) || 0;
      const price = Number(tx.price) || 0;
      realizedPnL += (price - avgBuyPrice) * qty;
    }
  });

  const totalLifetimePnL = unrealizedPnL + realizedPnL;

  return {
    totalBuyQty,
    totalSellQty,
    totalGoldHeld,
    avgBuyPrice,
    costBasisHeld,
    marketValueHeld,
    unrealizedPnL,
    unrealizedPnLPercent,
    realizedPnL,
    totalLifetimePnL,
  };
};

// ==========================================
// MAIN COMPONENT
// ==========================================
export default function App() {
  // Language & Theme
  const [lang, setLang] = useState(
    () => localStorage.getItem(STORAGE_KEY_LANG) || 'vn'
  );
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY_THEME);
    return saved ? saved === 'dark' : false;
  });

  // Market Price
  const [marketPrice, setMarketPrice] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY_PRICE);
    return saved ? parseFloat(saved) : 8500000;
  });
  const [marketPriceInput, setMarketPriceInput] = useState(() =>
    formatNumberInput(localStorage.getItem(STORAGE_KEY_PRICE) || '8500000')
  );
  const [toastMsg, setToastMsg] = useState(null);

  // Transactions
  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_TX);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Error loading transactions:', e);
    }
    return SAMPLE_TRANSACTIONS;
  });

  // Form state
  const [txType, setTxType] = useState('buy');
  const [qtyInput, setQtyInput] = useState('');
  const [priceInput, setPriceInput] = useState('');
  const [dateInput, setDateInput] = useState(
    () => new Date().toISOString().split('T')[0]
  );
  const [noteInput, setNoteInput] = useState('');

  // History Table state
  const [filterType, setFilterType] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortConfig, setSortConfig] = useState({
    key: 'date',
    direction: 'desc',
  });
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const fileInputRef = useRef(null);
  const t = translations[lang];

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_LANG, lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_THEME, darkMode ? 'dark' : 'light');
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_PRICE, marketPrice.toString());
  }, [marketPrice]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_TX, JSON.stringify(transactions));
  }, [transactions]);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  // Current Portfolio Metrics
  const metrics = useMemo(
    () => calculatePortfolioMetrics(transactions, marketPrice),
    [transactions, marketPrice]
  );

  // Live Preview Metrics (before confirming)
  const preview = useMemo(() => {
    const qty = parseFormattedNumber(qtyInput);
    const price = parseFormattedNumber(priceInput);
    if (qty <= 0 || price <= 0) return null;

    if (txType === 'sell' && qty > metrics.totalGoldHeld) {
      return { error: 'insufficientGold' };
    }

    const simulatedTx = {
      id: 'preview',
      type: txType,
      quantity: qty,
      price: price,
      date: dateInput,
      note: noteInput,
    };

    const nextMetrics = calculatePortfolioMetrics(
      [...transactions, simulatedTx],
      marketPrice
    );
    const thisTxRealizedPnL =
      txType === 'sell' ? (price - metrics.avgBuyPrice) * qty : 0;

    return {
      qty,
      price,
      nextMetrics,
      thisTxRealizedPnL,
    };
  }, [
    qtyInput,
    priceInput,
    txType,
    transactions,
    marketPrice,
    metrics.totalGoldHeld,
    metrics.avgBuyPrice,
    dateInput,
    noteInput,
  ]);

  // Handlers
  const handleMarketPriceInputChange = (e) => {
    const formatted = formatNumberInput(e.target.value);
    setMarketPriceInput(formatted);
    const numeric = parseFormattedNumber(formatted);
    if (numeric >= 0) {
      setMarketPrice(numeric);
    }
  };

  const handleAddTransaction = (e) => {
    e.preventDefault();
    const qty = parseFormattedNumber(qtyInput);
    const price = parseFormattedNumber(priceInput);

    if (qty <= 0 || price <= 0) return;
    if (txType === 'sell' && qty > metrics.totalGoldHeld) return;

    const newTx = {
      id: `tx-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      type: txType,
      quantity: qty,
      price: price,
      date: dateInput || new Date().toISOString().split('T')[0],
      note: noteInput.trim(),
    };

    setTransactions((prev) => [newTx, ...prev]);
    setQtyInput('');
    setPriceInput('');
    setNoteInput('');
  };

  const handleDeleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((tx) => tx.id !== id));
    setDeleteConfirmId(null);
  };

  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === 'desc' ? 'asc' : 'desc',
    }));
  };

  // Filtered & Sorted Transactions
  const displayedTransactions = useMemo(() => {
    return transactions
      .filter((tx) => {
        if (filterType !== 'all' && tx.type !== filterType) return false;
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          return (
            (tx.note || '').toLowerCase().includes(q) || tx.date.includes(q)
          );
        }
        return true;
      })
      .sort((a, b) => {
        let valA, valB;
        switch (sortConfig.key) {
          case 'date':
            valA = new Date(a.date).getTime();
            valB = new Date(b.date).getTime();
            break;
          case 'type':
            valA = a.type;
            valB = b.type;
            break;
          case 'quantity':
            valA = a.quantity;
            valB = b.quantity;
            break;
          case 'price':
            valA = a.price;
            valB = b.price;
            break;
          case 'total':
            valA = a.quantity * a.price;
            valB = b.quantity * b.price;
            break;
          default:
            valA = new Date(a.date).getTime();
            valB = new Date(b.date).getTime();
        }
        if (valA < valB) return sortConfig.direction === 'asc' ? -1 : 1;
        if (valA > valB) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
  }, [transactions, filterType, searchQuery, sortConfig]);

  // Export JSON
  const handleExportJSON = () => {
    const data = {
      version: 1,
      exportedAt: new Date().toISOString(),
      marketPrice,
      transactions,
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gold-tracker-backup-${
      new Date().toISOString().split('T')[0]
    }.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Import JSON
  const handleImportJSON = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        if (Array.isArray(parsed.transactions)) {
          setTransactions(parsed.transactions);
          if (typeof parsed.marketPrice === 'number') {
            setMarketPrice(parsed.marketPrice);
            setMarketPriceInput(formatNumberInput(parsed.marketPrice));
          }
          showToast(t.importSuccess);
        } else if (Array.isArray(parsed)) {
          setTransactions(parsed);
          showToast(t.importSuccess);
        } else {
          showToast(t.importError);
        }
      } catch {
        showToast(t.importError);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  // Export CSV
  const handleExportCSV = () => {
    const headers = [
      'Date',
      'Type',
      'Quantity (chi)',
      'Price (VND/chi)',
      'Total Value (VND)',
      'Realized PnL (VND)',
      'Note',
    ];
    const rows = transactions.map((tx) => {
      const total = tx.quantity * tx.price;
      const pnl =
        tx.type === 'sell' ? (tx.price - metrics.avgBuyPrice) * tx.quantity : 0;
      return [
        tx.date,
        tx.type.toUpperCase(),
        tx.quantity,
        tx.price,
        total,
        tx.type === 'sell' ? Math.round(pnl) : '',
        `"${(tx.note || '').replace(/"/g, '""')}"`,
      ].join(',');
    });
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob(['\uFEFF' + csv], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gold-tracker-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Styling helper classes based on theme
  const cardBg = darkMode
    ? 'bg-slate-900 border-slate-800 text-slate-100'
    : 'bg-white border-amber-100/80 text-slate-900';
  const subText = darkMode ? 'text-slate-400' : 'text-slate-500';
  const inputBg = darkMode
    ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-500 focus:border-amber-500 focus:ring-amber-500/20'
    : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400 focus:border-amber-500 focus:ring-amber-500/20';

  const getPnlColor = (val) => {
    if (val > 0) return darkMode ? 'text-emerald-400' : 'text-emerald-600';
    if (val < 0) return darkMode ? 'text-rose-400' : 'text-rose-600';
    return darkMode ? 'text-slate-300' : 'text-slate-600';
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-200 ${
        darkMode
          ? 'bg-slate-950 text-slate-100'
          : 'bg-gradient-to-br from-amber-50/60 via-slate-50 to-orange-50/40 text-slate-900'
      }`}
    >
      {/* Toast notification */}
      {toastMsg && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-xl border border-amber-500/40 animate-bounce">
          <Check className="h-4 w-4 text-amber-400" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* HEADER */}
      <header
        className={`sticky top-0 z-30 border-b backdrop-blur-md transition-colors ${
          darkMode
            ? 'bg-slate-950/85 border-slate-800'
            : 'bg-white/85 border-amber-200/60'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-yellow-600 text-white shadow-md shadow-amber-500/25">
              <Coins className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold leading-tight tracking-tight sm:text-xl">
                {t.appTitle}
              </h1>
              <p className={`hidden text-xs sm:block ${subText}`}>
                {t.appSubtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Language Toggle */}
            <button
              onClick={() => setLang((l) => (l === 'vn' ? 'en' : 'vn'))}
              className={`flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-all hover:scale-[1.02] active:scale-[0.98] ${
                darkMode
                  ? 'border-slate-700 bg-slate-800 text-amber-400 hover:bg-slate-700'
                  : 'border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100'
              }`}
              title="Switch Language"
            >
              <Languages className="h-4 w-4" />
              <span>{lang === 'vn' ? 'VN' : 'EN'}</span>
            </button>

            {/* Dark/Light Toggle */}
            <button
              onClick={() => setDarkMode((d) => !d)}
              className={`rounded-lg border p-2 transition-all hover:scale-[1.02] active:scale-[0.98] ${
                darkMode
                  ? 'border-slate-700 bg-slate-800 text-amber-400 hover:bg-slate-700'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100'
              }`}
              aria-label="Toggle Theme"
            >
              {darkMode ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 space-y-6">
        {/* MARKET PRICE INPUT BANNER */}
        <section
          className={`relative overflow-hidden rounded-2xl border p-5 shadow-sm ${
            darkMode
              ? 'bg-gradient-to-r from-amber-950/40 via-slate-900 to-slate-900 border-amber-500/30'
              : 'bg-gradient-to-r from-amber-50 via-white to-yellow-50/70 border-amber-300/70'
          }`}
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-500">
                <RefreshCw className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                  {t.marketPriceTitle}
                </h2>
                <p className={`text-xs mt-0.5 ${subText}`}>
                  {t.marketPriceHint}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:w-auto w-full">
              <div className="relative flex-1 sm:w-64">
                <input
                  type="text"
                  inputMode="decimal"
                  value={marketPriceInput}
                  onChange={handleMarketPriceInputChange}
                  placeholder="8,500,000"
                  className={`w-full rounded-xl border py-2.5 pl-4 pr-14 text-right text-lg font-bold outline-none ring-2 ring-transparent transition-all ${inputBg}`}
                />
                <span
                  className={`pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold ${subText}`}
                >
                  ₫/chỉ
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* DASHBOARD KPI CARDS */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {/* Total Gold Held */}
          <div
            className={`rounded-2xl border p-4 shadow-sm transition-all ${cardBg}`}
          >
            <div className="flex items-center justify-between">
              <span className={`text-xs font-medium ${subText}`}>
                {t.totalGoldHeld}
              </span>
              <Scale className="h-4 w-4 text-amber-500" />
            </div>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="text-2xl font-bold tracking-tight">
                {formatQty(metrics.totalGoldHeld)}
              </span>
              <span className={`text-sm font-medium ${subText}`}>
                {t.unitChi}
              </span>
            </div>
            <p className={`mt-1 text-xs ${subText}`}>
              {t.marketValue}: {formatVND(metrics.marketValueHeld)}
            </p>
          </div>

          {/* Average Buy Price */}
          <div
            className={`rounded-2xl border p-4 shadow-sm transition-all ${cardBg}`}
          >
            <div className="flex items-center justify-between">
              <span className={`text-xs font-medium ${subText}`}>
                {t.avgBuyPrice}
              </span>
              <Wallet className="h-4 w-4 text-blue-500" />
            </div>
            <div className="mt-2">
              <span className="text-xl font-bold tracking-tight">
                {formatVND(metrics.avgBuyPrice)}
              </span>
            </div>
            <p className={`mt-1 text-[11px] leading-tight ${subText}`}>
              {t.avgFormulaHint}
            </p>
          </div>

          {/* Unrealized Lifetime PnL */}
          <div
            className={`rounded-2xl border p-4 shadow-sm transition-all ${cardBg}`}
          >
            <div className="flex items-center justify-between">
              <span className={`text-xs font-medium ${subText}`}>
                {t.unrealizedPnl}
              </span>
              {metrics.unrealizedPnL >= 0 ? (
                <TrendingUp className="h-4 w-4 text-emerald-500" />
              ) : (
                <TrendingDown className="h-4 w-4 text-rose-500" />
              )}
            </div>
            <div className="mt-2">
              <span
                className={`text-xl font-bold tracking-tight ${getPnlColor(
                  metrics.unrealizedPnL
                )}`}
              >
                {formatVND(metrics.unrealizedPnL, true)}
              </span>
            </div>
            <p
              className={`mt-1 text-xs font-semibold ${getPnlColor(
                metrics.unrealizedPnL
              )}`}
            >
              {metrics.unrealizedPnLPercent > 0 ? '+' : ''}
              {metrics.unrealizedPnLPercent.toFixed(2)}%
            </p>
          </div>

          {/* Realized PnL */}
          <div
            className={`rounded-2xl border p-4 shadow-sm transition-all ${cardBg}`}
          >
            <div className="flex items-center justify-between">
              <span
                className={`flex items-center gap-1 text-xs font-medium ${subText}`}
              >
                {t.realizedPnl}
                <span className="group relative cursor-help">
                  <Info className="h-3.5 w-3.5 opacity-70" />
                  <span className="pointer-events-none absolute bottom-full left-1/2 z-40 mb-2 w-56 -translate-x-1/2 rounded-lg bg-slate-900 p-2 text-[11px] font-normal text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
                    {t.realizedPnlTooltip}
                  </span>
                </span>
              </span>
              <DollarSign className="h-4 w-4 text-amber-500" />
            </div>
            <div className="mt-2">
              <span
                className={`text-xl font-bold tracking-tight ${getPnlColor(
                  metrics.realizedPnL
                )}`}
              >
                {formatVND(metrics.realizedPnL, true)}
              </span>
            </div>
            <p className={`mt-1 text-xs ${subText}`}>
              {formatQty(metrics.totalSellQty)} {t.unitChi}{' '}
              {t.sell.toLowerCase()}
            </p>
          </div>

          {/* Total Lifetime PnL */}
          <div
            className={`rounded-2xl border p-4 shadow-sm transition-all sm:col-span-2 lg:col-span-1 ${
              darkMode
                ? 'bg-gradient-to-br from-slate-900 to-amber-950/30 border-amber-500/30'
                : 'bg-gradient-to-br from-white to-amber-50 border-amber-200'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className={`text-xs font-semibold ${subText}`}>
                {t.totalLifetimePnl}
              </span>
              <Coins className="h-4 w-4 text-amber-500" />
            </div>
            <div className="mt-2">
              <span
                className={`text-xl font-extrabold tracking-tight ${getPnlColor(
                  metrics.totalLifetimePnL
                )}`}
              >
                {formatVND(metrics.totalLifetimePnL, true)}
              </span>
            </div>
            <p className={`mt-1 text-xs ${subText}`}>
              {t.unrealizedPnl.split(' ')[0]} + {t.realizedPnl.split(' ')[0]}
            </p>
          </div>
        </section>

        {/* TRANSACTION FORM + LIVE PREVIEW */}
        <section className={`rounded-2xl border p-5 shadow-sm ${cardBg}`}>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Form Side */}
            <div className="lg:col-span-7">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-base font-bold flex items-center gap-2">
                  <Plus className="h-4 w-4 text-amber-500" />
                  {t.addTransaction}
                </h2>

                {/* Buy / Sell Toggle */}
                <div
                  className={`inline-flex rounded-xl p-1 ${
                    darkMode ? 'bg-slate-800' : 'bg-slate-100'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setTxType('buy')}
                    className={`flex items-center gap-1.5 rounded-lg px-4 py-1.5 text-sm font-semibold transition-all ${
                      txType === 'buy'
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : `${subText} hover:text-emerald-500`
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                    {t.buy}
                  </button>
                  <button
                    type="button"
                    onClick={() => setTxType('sell')}
                    className={`flex items-center gap-1.5 rounded-lg px-4 py-1.5 text-sm font-semibold transition-all ${
                      txType === 'sell'
                        ? 'bg-rose-600 text-white shadow-sm'
                        : `${subText} hover:text-rose-500`
                    }`}
                  >
                    <Minus className="h-4 w-4" />
                    {t.sell}
                  </button>
                </div>
              </div>

              <form onSubmit={handleAddTransaction} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      className={`mb-1.5 block text-xs font-semibold ${subText}`}
                    >
                      {t.quantity} *
                    </label>
                    <input
                      type="number"
                      step="any"
                      min="0.0001"
                      required
                      value={qtyInput}
                      onChange={(e) => setQtyInput(e.target.value)}
                      placeholder={t.quantityPlaceholder}
                      className={`w-full rounded-xl border px-3.5 py-2.5 text-sm font-medium outline-none ring-2 ring-transparent transition-all ${inputBg}`}
                    />
                  </div>
                  <div>
                    <label
                      className={`mb-1.5 block text-xs font-semibold ${subText}`}
                    >
                      {t.pricePerChi} *
                    </label>
                    <input
                      type="text"
                      inputMode="decimal"
                      required
                      value={priceInput}
                      onChange={(e) =>
                        setPriceInput(formatNumberInput(e.target.value))
                      }
                      placeholder={t.pricePlaceholder}
                      className={`w-full rounded-xl border px-3.5 py-2.5 text-sm font-medium outline-none ring-2 ring-transparent transition-all ${inputBg}`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      className={`mb-1.5 block text-xs font-semibold ${subText}`}
                    >
                      {t.date}
                    </label>
                    <div className="relative">
                      <input
                        type="date"
                        value={dateInput}
                        onChange={(e) => setDateInput(e.target.value)}
                        className={`w-full rounded-xl border px-3.5 py-2.5 text-sm font-medium outline-none ring-2 ring-transparent transition-all ${inputBg}`}
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      className={`mb-1.5 block text-xs font-semibold ${subText}`}
                    >
                      {t.note}
                    </label>
                    <input
                      type="text"
                      value={noteInput}
                      onChange={(e) => setNoteInput(e.target.value)}
                      placeholder={t.notePlaceholder}
                      className={`w-full rounded-xl border px-3.5 py-2.5 text-sm font-medium outline-none ring-2 ring-transparent transition-all ${inputBg}`}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={!preview || Boolean(preview?.error)}
                  className={`w-full rounded-xl py-3 text-sm font-bold text-white shadow-md transition-all active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 ${
                    txType === 'buy'
                      ? 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/20'
                      : 'bg-rose-600 hover:bg-rose-700 shadow-rose-600/20'
                  }`}
                >
                  {txType === 'buy' ? t.confirmBuy : t.confirmSell}
                </button>
              </form>
            </div>

            {/* Live Preview Box */}
            <div
              className={`lg:col-span-5 flex flex-col justify-between rounded-xl border p-4 ${
                darkMode
                  ? 'bg-slate-800/60 border-slate-700'
                  : 'bg-amber-50/50 border-amber-200/70'
              }`}
            >
              <div>
                <div className="mb-3 flex items-center gap-2">
                  <span className="flex h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
                  <h3 className="text-sm font-bold">{t.livePreviewTitle}</h3>
                </div>

                {!preview ? (
                  <div
                    className={`flex h-44 items-center justify-center rounded-lg border border-dashed text-center text-xs p-4 ${
                      darkMode
                        ? 'border-slate-700 text-slate-400'
                        : 'border-amber-200 text-slate-500'
                    }`}
                  >
                    {t.enterValidNumbers}
                  </div>
                ) : preview.error === 'insufficientGold' ? (
                  <div className="flex h-44 items-center justify-center rounded-lg border border-rose-500/40 bg-rose-500/10 p-4 text-center text-sm font-semibold text-rose-500">
                    {t.insufficientGold} ({formatQty(metrics.totalGoldHeld)}{' '}
                    {t.unitChi})
                  </div>
                ) : (
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center justify-between border-b border-dashed pb-2 border-slate-300 dark:border-slate-700">
                      <span className={subText}>{t.colTotal}</span>
                      <span className="font-bold">
                        {formatVND(preview.qty * preview.price)}
                      </span>
                    </div>

                    {txType === 'buy' ? (
                      <>
                        {/* Buy Preview */}
                        <div className="flex items-center justify-between">
                          <span className={subText}>{t.newAvgPrice}</span>
                          <div className="text-right">
                            <span className="font-bold text-amber-600 dark:text-amber-400">
                              {formatVND(preview.nextMetrics.avgBuyPrice)}
                            </span>
                            <div className={`text-[11px] ${subText}`}>
                              {t.current}: {formatVND(metrics.avgBuyPrice)}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className={subText}>{t.newTotalGold}</span>
                          <div className="text-right">
                            <span className="font-bold">
                              {formatQty(preview.nextMetrics.totalGoldHeld)}{' '}
                              {t.unitChi}
                            </span>
                            <div className={`text-[11px] ${subText}`}>
                              {t.current}: {formatQty(metrics.totalGoldHeld)}{' '}
                              {t.unitChi}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-2 border-t border-dashed border-slate-300 dark:border-slate-700">
                          <span className={subText}>{t.newUnrealizedPnl}</span>
                          <div className="text-right">
                            <span
                              className={`font-bold ${getPnlColor(
                                preview.nextMetrics.unrealizedPnL
                              )}`}
                            >
                              {formatVND(
                                preview.nextMetrics.unrealizedPnL,
                                true
                              )}
                            </span>
                            <div className={`text-[11px] ${subText}`}>
                              {t.current}:{' '}
                              {formatVND(metrics.unrealizedPnL, true)}
                            </div>
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        {/* Sell Preview */}
                        <div className="flex items-center justify-between">
                          <span className={subText}>{t.newTotalGold}</span>
                          <div className="text-right">
                            <span className="font-bold">
                              {formatQty(preview.nextMetrics.totalGoldHeld)}{' '}
                              {t.unitChi}
                            </span>
                            <div className={`text-[11px] ${subText}`}>
                              {t.current}: {formatQty(metrics.totalGoldHeld)}{' '}
                              {t.unitChi}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className={subText}>{t.txRealizedPnl}</span>
                          <span
                            className={`font-bold ${getPnlColor(
                              preview.thisTxRealizedPnL
                            )}`}
                          >
                            {formatVND(preview.thisTxRealizedPnL, true)}
                          </span>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className={subText}>
                            {t.newTotalRealizedPnl}
                          </span>
                          <div className="text-right">
                            <span
                              className={`font-bold ${getPnlColor(
                                preview.nextMetrics.realizedPnL
                              )}`}
                            >
                              {formatVND(preview.nextMetrics.realizedPnL, true)}
                            </span>
                            <div className={`text-[11px] ${subText}`}>
                              {t.current}:{' '}
                              {formatVND(metrics.realizedPnL, true)}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-2 border-t border-dashed border-slate-300 dark:border-slate-700">
                          <span className={subText}>{t.newUnrealizedPnl}</span>
                          <span
                            className={`font-bold ${getPnlColor(
                              preview.nextMetrics.unrealizedPnL
                            )}`}
                          >
                            {formatVND(preview.nextMetrics.unrealizedPnL, true)}
                          </span>
                        </div>
                      </>
                    )}
                  </div>
                )}
              </div>
              <p className={`mt-3 text-[11px] ${subText}`}>
                {t.previewSubtitle}
              </p>
            </div>
          </div>
        </section>

        {/* TRANSACTION HISTORY */}
        <section
          className={`rounded-2xl border shadow-sm overflow-hidden ${cardBg}`}
        >
          {/* Table Header / Toolbar */}
          <div className="flex flex-col gap-3 border-b p-5 sm:flex-row sm:items-center sm:justify-between border-slate-200/70 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <History className="h-5 w-5 text-amber-500" />
              <h2 className="text-base font-bold">{t.historyTitle}</h2>
              <span
                className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                  darkMode
                    ? 'bg-slate-800 text-slate-300'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                {transactions.length} {t.totalTx}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <input
                type="file"
                ref={fileInputRef}
                accept=".json"
                onChange={handleImportJSON}
                className="hidden"
              />
              <button
                onClick={handleExportJSON}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  darkMode
                    ? 'border-slate-700 bg-slate-800 hover:bg-slate-700'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                <FileJson className="h-3.5 w-3.5 text-amber-500" />
                {t.exportJson}
              </button>
              <button
                onClick={() => fileInputRef.current?.click()}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  darkMode
                    ? 'border-slate-700 bg-slate-800 hover:bg-slate-700'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                <Upload className="h-3.5 w-3.5 text-blue-500" />
                {t.importJson}
              </button>
              <button
                onClick={handleExportCSV}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  darkMode
                    ? 'border-slate-700 bg-slate-800 hover:bg-slate-700'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                <FileSpreadsheet className="h-3.5 w-3.5 text-emerald-500" />
                {t.exportCsv}
              </button>
            </div>
          </div>

          {/* Filter & Search Bar */}
          <div className="flex flex-col gap-3 px-5 py-3 sm:flex-row sm:items-center sm:justify-between border-b border-slate-200/70 dark:border-slate-800">
            <div className="flex items-center gap-1.5">
              {['all', 'buy', 'sell'].map((type) => (
                <button
                  key={type}
                  onClick={() => setFilterType(type)}
                  className={`rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                    filterType === type
                      ? 'bg-amber-500 text-white'
                      : darkMode
                      ? 'bg-slate-800 text-slate-400 hover:text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {type === 'all' ? t.all : type === 'buy' ? t.buy : t.sell}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className={`w-full sm:w-56 rounded-lg border px-3 py-1.5 text-xs outline-none ${inputBg}`}
              />
              {transactions.length === 0 ? (
                <button
                  onClick={() => setTransactions(SAMPLE_TRANSACTIONS)}
                  className="whitespace-nowrap rounded-lg bg-amber-500/15 px-3 py-1.5 text-xs font-semibold text-amber-600 dark:text-amber-400 hover:bg-amber-500/25"
                >
                  {t.loadSample}
                </button>
              ) : showClearConfirm ? (
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => {
                      setTransactions([]);
                      setShowClearConfirm(false);
                    }}
                    className="rounded bg-rose-600 px-2 py-1 text-xs font-semibold text-white"
                  >
                    {t.yes}
                  </button>
                  <button
                    onClick={() => setShowClearConfirm(false)}
                    className="rounded bg-slate-200 px-2 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-700 dark:text-slate-200"
                  >
                    {t.no}
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowClearConfirm(true)}
                  className="whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-semibold text-rose-500 hover:bg-rose-500/10"
                >
                  {t.clearAll}
                </button>
              )}
            </div>
          </div>

          {/* Responsive Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead
                className={`text-xs uppercase ${
                  darkMode
                    ? 'bg-slate-800/70 text-slate-400'
                    : 'bg-slate-50 text-slate-500'
                }`}
              >
                <tr>
                  {[
                    { key: 'date', label: t.colDate },
                    { key: 'type', label: t.colType },
                    { key: 'quantity', label: t.colQty },
                    { key: 'price', label: t.colPrice },
                    { key: 'total', label: t.colTotal },
                  ].map((col) => (
                    <th
                      key={col.key}
                      onClick={() => handleSort(col.key)}
                      className="cursor-pointer whitespace-nowrap px-4 py-3 font-semibold hover:text-amber-500"
                    >
                      <span className="inline-flex items-center gap-1">
                        {col.label}
                        <ArrowUpDown className="h-3 w-3 opacity-60" />
                      </span>
                    </th>
                  ))}
                  <th className="whitespace-nowrap px-4 py-3 font-semibold">
                    {t.colPnl}
                  </th>
                  <th className="px-4 py-3 font-semibold">{t.colNote}</th>
                  <th className="px-4 py-3 text-right font-semibold">
                    {t.colActions}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800">
                {displayedTransactions.length === 0 ? (
                  <tr>
                    <td
                      colSpan={8}
                      className={`px-4 py-12 text-center text-sm ${subText}`}
                    >
                      {t.noTransactions}
                    </td>
                  </tr>
                ) : (
                  displayedTransactions.map((tx) => {
                    const total = tx.quantity * tx.price;
                    const txPnl =
                      tx.type === 'sell'
                        ? (tx.price - metrics.avgBuyPrice) * tx.quantity
                        : null;

                    return (
                      <tr
                        key={tx.id}
                        className={`transition-colors ${
                          darkMode
                            ? 'hover:bg-slate-800/50'
                            : 'hover:bg-amber-50/40'
                        }`}
                      >
                        <td className="whitespace-nowrap px-4 py-3.5 text-xs font-medium">
                          {tx.date}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3.5">
                          <span
                            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                              tx.type === 'buy'
                                ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                                : 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                            }`}
                          >
                            {tx.type === 'buy' ? t.buy : t.sell}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-4 py-3.5 font-semibold">
                          {formatQty(tx.quantity)}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3.5">
                          {formatVND(tx.price)}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3.5 font-medium">
                          {formatVND(total)}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3.5 font-semibold">
                          {txPnl !== null ? (
                            <span className={getPnlColor(txPnl)}>
                              {formatVND(txPnl, true)}
                            </span>
                          ) : (
                            <span className={subText}>—</span>
                          )}
                        </td>
                        <td
                          className={`max-w-[180px] truncate px-4 py-3.5 text-xs ${subText}`}
                        >
                          {tx.note || '—'}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3.5 text-right">
                          {deleteConfirmId === tx.id ? (
                            <div className="inline-flex items-center gap-1">
                              <button
                                onClick={() => handleDeleteTransaction(tx.id)}
                                className="rounded bg-rose-600 p-1 text-white hover:bg-rose-700"
                                title={t.yes}
                              >
                                <Check className="h-3.5 w-3.5" />
                              </button>
                              <button
                                onClick={() => setDeleteConfirmId(null)}
                                className="rounded bg-slate-200 p-1 text-slate-700 hover:bg-slate-300 dark:bg-slate-700 dark:text-slate-200"
                                title={t.no}
                              >
                                <X className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => setDeleteConfirmId(tx.id)}
                              className={`rounded-lg p-1.5 transition-colors ${
                                darkMode
                                  ? 'text-slate-400 hover:bg-rose-500/15 hover:text-rose-400'
                                  : 'text-slate-400 hover:bg-rose-50 hover:text-rose-600'
                              }`}
                              title={t.colActions}
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
