import React, { useState, useEffect } from 'react';
import * as XLSX from 'xlsx';

const TABS = [
  { id: 'tesoreria', label: '💰 Tesorería' },
  { id: 'resultados', label: '📊 Cuenta de Resultados' },
  { id: 'inversiones', label: '📈 Plan de Inversiones' }
];

export default function FinancialPlan() {
  const [activeTab, setActiveTab] = useState('tesoreria');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showRawResultsTable, setShowRawResultsTable] = useState(false);

  useEffect(() => {
    const fetchAndParseExcel = async () => {
      try {
        setLoading(true);
        // Fetch the Excel sheet from public folder using the correct Vite BASE_URL
        const baseUrl = import.meta.env.BASE_URL || '/';
        const response = await fetch(`${baseUrl}Plan financiero 2025.xlsx`);
        if (!response.ok) {
          throw new Error(
            `No se pudo encontrar el archivo "Plan financiero 2025.xlsx" en la ruta "${baseUrl}Plan financiero 2025.xlsx". Asegúrate de que existe en la carpeta public.`
          );
        }
        
        const arrayBuffer = await response.arrayBuffer();
        const workbook = XLSX.read(arrayBuffer, { type: 'array' });
        
        const parsedData = {};
        
        workbook.SheetNames.forEach(sheetName => {
          const sheet = workbook.Sheets[sheetName];
          // Use header: 1 to get a 2D array of cells, defval: '' to keep cells filled
          const rawRows = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: '' });
          
          // Normalize sheet names to match our keys (remove accents, trim, lowercase)
          const normalized = sheetName.toLowerCase()
            .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
            .trim();
          
          if (normalized.includes('tesoreria')) {
            parsedData.tesoreria = rawRows;
          } else if (normalized.includes('resultado') || normalized.includes('cuenta')) {
            parsedData.resultados = rawRows;
          } else if (normalized.includes('invers')) {
            parsedData.inversiones = rawRows;
          } else {
            parsedData[normalized] = rawRows;
          }
        });

        setData(parsedData);
        setError(null);
      } catch (err) {
        console.error('Error al cargar el Excel:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAndParseExcel();
  }, []);

  // Helper to format currency or numbers
  const formatValue = (val, sheetKey, rowIndex, colIndex, isHeader = false) => {
    if (val === null || val === undefined || val === '') return '';
    
    // If it's a number, format appropriately
    if (typeof val === 'number') {
      // In investment plan, the 5th column (index 4) is "Periodo amortización" (in years)
      if (sheetKey === 'inversiones' && colIndex === 4 && rowIndex > 4) {
        return `${val} ${val === 1 ? 'año' : 'años'}`;
      }
      
      // Default money formatting
      return new Intl.NumberFormat('es-ES', {
        style: 'currency',
        currency: 'EUR',
        maximumFractionDigits: 0
      }).format(val);
    }

    if (val instanceof Date) {
      return val.toLocaleDateString('es-ES');
    }

    if (typeof val === 'object') {
      return JSON.stringify(val);
    }
    
    return String(val);
  };

  // Helper to detect if a row is a major section title or total row to style it beautifully
  const getRowStyle = (row, sheetKey) => {
    if (!row || row.length === 0) return '';
    
    const rowStr = row.map(c => String(c).trim().toLowerCase()).join(' ');
    
    // Header divisions
    if (rowStr.includes('entradas') && (rowStr.includes('enero') || rowStr.split(' ').length < 5)) {
      return 'bg-blue-900/30 text-blue-200 border-y border-blue-500/20 font-black uppercase tracking-wider text-xs';
    }
    if (rowStr.includes('salidas') && (rowStr.includes('enero') || rowStr.split(' ').length < 5)) {
      return 'bg-purple-900/30 text-purple-200 border-y border-purple-500/20 font-black uppercase tracking-wider text-xs';
    }
    
    // Totals rows
    if (
      rowStr.includes('total entradas') ||
      rowStr.includes('total salidas') ||
      rowStr.includes('total ingresos') ||
      rowStr.includes('total gastos') ||
      rowStr.includes('saldo entradas-salidas') ||
      rowStr.includes('saldo acumulado') ||
      rowStr.includes('inversion inicial') ||
      rowStr.includes('totales')
    ) {
      return 'bg-zinc-800/80 font-bold border-y border-white/10 text-white text-base';
    }

    // Normal rows
    return 'hover:bg-white/5 border-b border-white/5 text-white/80 transition-colors duration-150';
  };

  // Clean empty rows
  const cleanRows = (rows) => {
    if (!rows) return [];
    return rows.filter(row => row && row.some(cell => cell !== null && cell !== undefined && cell !== ''));
  };

  // Custom parser for Cuenta de Resultados to show Dashboard Cards
  const getDashboardData = () => {
    if (!data || !data.resultados) return null;
    const rows = data.resultados;
    
    const ingresos = [];
    const gastos = [];
    let bai = null;

    rows.forEach((row, rowIndex) => {
      // Ingresos: columns A (index 0) and B (index 1)
      if (row[0] && row[1] !== undefined && row[1] !== '') {
        const val = parseFloat(row[1]);
        if (!isNaN(val)) {
          if (String(row[0]).toLowerCase().includes('total')) {
            // Total ingresos
          } else {
            ingresos.push({ label: row[0], value: val });
          }
        }
      }

      // Gastos: columns D (index 3) and E (index 4)
      if (row[3] && row[4] !== undefined && row[4] !== '') {
        const val = parseFloat(row[4]);
        if (!isNaN(val)) {
          if (String(row[3]).toLowerCase().includes('total')) {
            // Total gastos
          } else {
            gastos.push({ label: row[3], value: val });
          }
        }
      }

      // BAI: Look for "BAI" in the row
      row.forEach((cell, cellIndex) => {
        if (typeof cell === 'string' && cell.toLowerCase().includes('bai')) {
          // Scan next columns for numeric value
          for (let i = cellIndex + 1; i < row.length; i++) {
            if (row[i] !== undefined && row[i] !== '' && !isNaN(parseFloat(row[i]))) {
              bai = { label: cell, value: parseFloat(row[i]) };
              break;
            }
          }
        }
      });
    });

    const totalIngresos = ingresos.reduce((sum, item) => sum + item.value, 0);
    const totalGastos = gastos.reduce((sum, item) => sum + item.value, 0);

    return { ingresos, gastos, totalIngresos, totalGastos, bai };
  };

  // Render Loader
  if (loading) {
    return (
      <div className="w-full bg-[#121214] rounded-3xl p-10 border border-white/10 flex flex-col items-center justify-center space-y-6 min-h-[300px]">
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 rounded-full border-4 border-[#3B82F6]/20 border-t-[#3B82F6] animate-spin"></div>
        </div>
        <p className="font-sans text-white/50 text-sm animate-pulse uppercase tracking-widest font-bold">
          Cargando Plan Financiero...
        </p>
      </div>
    );
  }

  // Render Error
  if (error) {
    return (
      <div className="w-full bg-red-950/20 rounded-3xl p-10 border border-red-500/20 text-center space-y-4">
        <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto border border-red-500/20 text-red-400 text-3xl font-black">
          !
        </div>
        <h3 className="text-xl font-bold text-white uppercase">Error al leer el plan financiero</h3>
        <p className="text-white/60 max-w-lg mx-auto leading-relaxed">{error}</p>
        <div className="text-xs text-white/40 bg-black/30 p-4 rounded-xl border border-white/5 font-mono max-w-md mx-auto">
          Por favor, verifica que el archivo 'Plan financiero 2025.xlsx' esté en la carpeta public/ del proyecto.
        </div>
      </div>
    );
  }

  // Render Content
  const tesoreriaRows = cleanRows(data?.tesoreria);
  const inversionesRows = cleanRows(data?.inversiones);
  const rawResultadosRows = cleanRows(data?.resultados);
  const dbData = getDashboardData();

  return (
    <div className="w-full space-y-8">
      {/* Dynamic Tab Switcher */}
      <div className="flex flex-wrap gap-2 p-1.5 bg-black/40 backdrop-blur-md rounded-2xl border border-white/10 w-fit max-w-full">
        {TABS.map(tab => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-3 rounded-xl font-sans text-sm font-bold tracking-wide uppercase transition-all duration-300 ${
                isActive
                  ? 'bg-[#3B82F6] text-white shadow-lg shadow-blue-500/20 scale-105'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab 1: Tesorería (Dynamic wide table) */}
      {activeTab === 'tesoreria' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center flex-wrap gap-4">
            <div>
              <h3 className="text-2xl font-black uppercase text-white tracking-tight">Presupuesto de Tesorería</h3>
              <p className="text-sm text-white/50">Control mensual detallado de flujos de caja del año 2025.</p>
            </div>
            <div className="flex items-center gap-2 px-3 py-1 bg-emerald-500/10 rounded-full border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              Dinámico
            </div>
          </div>

          {/* Interactive grid wrapper with horizontal scrolling & sticky first column */}
          <div className="w-full rounded-2xl border border-white/10 bg-black/40 overflow-hidden shadow-2xl relative">
            <div className="overflow-x-auto max-w-full">
              <table className="w-full text-left border-collapse font-sans text-xs">
                <thead>
                  {/* Find the header row (contains Enero) or fallback to first row */}
                  {tesoreriaRows.slice(0, 1).map((row, rIdx) => (
                    <tr key={rIdx} className="bg-zinc-900 border-b border-white/10 text-white font-extrabold uppercase tracking-widest text-[10px]">
                      {row.map((cell, cIdx) => {
                        const isConcept = cIdx === 0;
                        return (
                          <th
                            key={cIdx}
                            className={`p-4 py-5 whitespace-nowrap ${
                              isConcept
                                ? 'font-black border-r border-white/10 text-left min-w-[220px] sticky left-0 bg-zinc-900 z-10'
                                : 'text-center'
                            }`}
                          >
                            {cell}
                          </th>
                        );
                      })}
                    </tr>
                  ))}
                </thead>
                <tbody>
                  {tesoreriaRows.slice(1).map((row, rIdx) => {
                    const rowClass = getRowStyle(row, 'tesoreria');
                    const isTotalRow = rowClass.includes('font-bold') || rowClass.includes('bg-blue-900') || rowClass.includes('bg-purple-900');
                    
                    return (
                      <tr key={rIdx} className={rowClass}>
                        {row.map((cell, cIdx) => {
                          const isSticky = cIdx === 0;
                          const formatted = formatValue(cell, 'tesoreria', rIdx + 1, cIdx);
                          
                          // Custom colors for cells based on content
                          let cellTextClass = 'text-white/80';
                          if (typeof cell === 'number') {
                            if (cell < 0) {
                              cellTextClass = 'text-rose-400 font-semibold';
                            } else if (cell > 0 && (String(row[0] || '').toLowerCase().includes('saldo') || String(row[0] || '').toLowerCase().includes('total'))) {
                              cellTextClass = 'text-emerald-400 font-semibold';
                            } else {
                              cellTextClass = 'text-white font-medium';
                            }
                          } else if (isSticky) {
                            cellTextClass = isTotalRow ? 'text-white font-bold' : 'text-white/90 font-medium';
                          }

                          return (
                            <td
                              key={cIdx}
                              className={`p-3.5 px-4 whitespace-nowrap border-r border-white/5 last:border-r-0 ${
                                isSticky
                                  ? 'font-semibold border-r border-white/10 text-left min-w-[220px] sticky left-0 bg-[#161619] z-10 shadow-[2px_0_5px_rgba(0,0,0,0.3)]'
                                  : 'text-center'
                              }`}
                            >
                              <span className={cellTextClass}>{formatted}</span>
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            
            {/* Scroll Indicator helper for mobile */}
            <div className="md:hidden flex items-center justify-center gap-2 p-3 bg-white/5 border-t border-white/10 text-white/50 text-[10px] uppercase tracking-wider font-bold">
              <span>Swipe hacia la derecha para ver los meses</span>
              <svg className="w-4 h-4 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Cuenta de Resultados (Sleek Dashboard with P&L structure) */}
      {activeTab === 'resultados' && (
        <div className="space-y-8">
          <div className="flex justify-between items-center flex-wrap gap-4">
            <div>
              <h3 className="text-2xl font-black uppercase text-white tracking-tight">Cuenta de Resultados</h3>
              <p className="text-sm text-white/50">Resumen de ingresos, gastos y margen neto proyectado para 2025.</p>
            </div>
            <button
              onClick={() => setShowRawResultsTable(!showRawResultsTable)}
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 hover:text-white text-xs font-bold uppercase transition-all duration-200"
            >
              {showRawResultsTable ? '📋 Ver Vista Dashboard' : '📅 Ver Tabla Completa'}
            </button>
          </div>

          {!showRawResultsTable && dbData ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Card 1: Revenues */}
              <div className="bg-[#121214]/60 backdrop-blur-md border border-emerald-500/20 rounded-[35px] p-6 shadow-2xl space-y-6 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-xs font-black uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                      Ingresos
                    </span>
                    {/* Revenue Icon */}
                    <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                      </svg>
                    </div>
                  </div>
                  
                  <h4 className="text-sm text-white/50 font-bold uppercase tracking-wider mb-2">Total Ingresos Explotación</h4>
                  <p className="text-4xl font-black text-emerald-400 leading-none">
                    {new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(dbData.totalIngresos)}
                  </p>
                </div>

                <div className="space-y-3.5 border-t border-white/5 pt-6 mt-6">
                  {dbData.ingresos.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center text-sm">
                      <span className="text-white/60 font-medium">{item.label}</span>
                      <span className="text-white font-bold">
                        {new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(item.value)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card 2: Expenses */}
              <div className="bg-[#121214]/60 backdrop-blur-md border border-purple-500/20 rounded-[35px] p-6 shadow-2xl space-y-6 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-xs font-black uppercase tracking-widest text-purple-400 bg-purple-500/10 px-3 py-1 rounded-full border border-purple-500/20">
                      Gastos
                    </span>
                    {/* Expense Icon */}
                    <div className="w-10 h-10 rounded-full bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0v-8m0 8l-8-8-4 4-6-6" />
                      </svg>
                    </div>
                  </div>

                  <h4 className="text-sm text-white/50 font-bold uppercase tracking-wider mb-2">Total Gastos Explotación</h4>
                  <p className="text-4xl font-black text-purple-400 leading-none">
                    {new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(dbData.totalGastos)}
                  </p>
                </div>

                <div className="space-y-2 border-t border-white/5 pt-4 mt-4 max-h-[220px] overflow-y-auto pr-1">
                  {dbData.gastos.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center text-xs py-1 border-b border-white/5 last:border-0">
                      <span className="text-white/60 font-medium">{item.label}</span>
                      <span className="text-white font-bold">
                        {new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(item.value)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card 3: BAI (Profitability) */}
              <div className="bg-[#121214]/60 backdrop-blur-md border border-white/10 rounded-[35px] p-6 shadow-2xl space-y-6 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <span className={`text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full border ${
                      dbData.bai && dbData.bai.value < 0
                        ? 'text-rose-400 bg-rose-500/10 border-rose-500/20'
                        : 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
                    }`}>
                      {dbData.bai && dbData.bai.value < 0 ? 'Déficit Inicial' : 'Resultado Neto'}
                    </span>
                    
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center border ${
                      dbData.bai && dbData.bai.value < 0
                        ? 'bg-rose-500/10 border-rose-500/20 text-rose-400'
                        : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                    }`}>
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                  </div>

                  <h4 className="text-sm text-white/50 font-bold uppercase tracking-wider mb-2">BAI (Beneficio Antes de Impuestos)</h4>
                  <p className={`text-4xl font-black leading-none ${
                    dbData.bai && dbData.bai.value < 0 ? 'text-rose-400' : 'text-emerald-400'
                  }`}>
                    {dbData.bai ? new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(dbData.bai.value) : '0 €'}
                  </p>
                </div>

                <div className="bg-white/5 rounded-2xl p-4 border border-white/10 text-xs text-white/60 leading-relaxed font-medium">
                  {dbData.bai && dbData.bai.value < 0 ? (
                    <p>
                      📌 Es normal que una startup registre un **BAI inicial negativo ({-new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(dbData.bai.value)})** durante el primer año. Esto responde al desarrollo del MVP, salarios (Bootstrapping), y publicidad inicial, financiados sólidamente mediante las aportaciones de socios, préstamos y crowdfunding planificados.
                    </p>
                  ) : (
                    <p>
                      🎉 La viabilidad económica inicial arroja un saldo positivo, cubriendo holgadamente los costes operativos de la startup.
                    </p>
                  )}
                </div>
              </div>
            </div>
          ) : (
            /* Raw tabular view fallback */
            <div className="w-full rounded-2xl border border-white/10 bg-black/40 overflow-hidden shadow-2xl">
              <table className="w-full text-left border-collapse font-sans text-xs">
                <tbody>
                  {rawResultadosRows.map((row, rIdx) => {
                    const isHeader = rIdx === 0 || row.some(cell => typeof cell === 'string' && (cell.toLowerCase().includes('ingresos') || cell.toLowerCase().includes('gastos') || cell.toLowerCase().includes('bai')));
                    const rowClass = isHeader
                      ? 'bg-zinc-900 border-b border-white/10 text-white font-extrabold uppercase tracking-widest text-[10px]'
                      : getRowStyle(row, 'resultados');
                    
                    return (
                      <tr key={rIdx} className={rowClass}>
                        {row.map((cell, cIdx) => {
                          const formatted = formatValue(cell, 'resultados', rIdx, cIdx, isHeader);
                          
                          let cellTextClass = 'text-white/80';
                          if (isHeader) {
                            cellTextClass = 'text-white font-black';
                          } else if (typeof cell === 'number') {
                            cellTextClass = cell < 0 ? 'text-rose-400 font-semibold' : 'text-white font-medium';
                          }

                          return (
                            <td key={cIdx} className="p-3.5 px-6 border-r border-white/5 last:border-r-0">
                              <span className={cellTextClass}>{formatted}</span>
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Plan de Inversiones (Clear structured spreadsheet table) */}
      {activeTab === 'inversiones' && (
        <div className="space-y-4">
          <div>
            <h3 className="text-2xl font-black uppercase text-white tracking-tight">Plan de Inversiones y Amortizaciones</h3>
            <p className="text-sm text-white/50">Cálculo de la amortización anual y mensual de los activos de la empresa.</p>
          </div>

          <div className="w-full rounded-2xl border border-white/10 bg-black/40 overflow-hidden shadow-2xl relative">
            <div className="overflow-x-auto max-w-full">
              <table className="w-full text-left border-collapse font-sans text-xs">
                <thead>
                  {/* Find headers (Concepto, Valor inicial etc.) or fallback to first rows */}
                  {inversionesRows.slice(1, 2).map((row, rIdx) => (
                    <tr key={rIdx} className="bg-zinc-900 border-b border-white/10 text-white font-extrabold uppercase tracking-widest text-[10px]">
                      {row.map((cell, cIdx) => {
                        const isConcept = cIdx === 0;
                        return (
                          <th
                            key={cIdx}
                            className={`p-4 py-5 whitespace-nowrap ${
                              isConcept
                                ? 'font-black border-r border-white/10 text-left min-w-[220px] sticky left-0 bg-zinc-900 z-10'
                                : 'text-center'
                            }`}
                          >
                            {cell || (cIdx === 0 ? 'Categoría' : '')}
                          </th>
                        );
                      })}
                    </tr>
                  ))}
                </thead>
                <tbody>
                  {inversionesRows.slice(2).map((row, rIdx) => {
                    const rowClass = getRowStyle(row, 'inversiones');
                    const isTotalRow = rowClass.includes('font-bold') || rowClass.includes('bg-zinc-800');
                    
                    return (
                      <tr key={rIdx} className={rowClass}>
                        {row.map((cell, cIdx) => {
                          const isSticky = cIdx === 0;
                          const formatted = formatValue(cell, 'inversiones', rIdx + 2, cIdx);
                          
                          let cellTextClass = 'text-white/80';
                          if (typeof cell === 'number') {
                            cellTextClass = 'text-white font-medium';
                          } else if (isSticky) {
                            cellTextClass = isTotalRow ? 'text-white font-bold' : 'text-white/90 font-medium';
                          }

                          return (
                            <td
                              key={cIdx}
                              className={`p-3.5 px-4 whitespace-nowrap border-r border-white/5 last:border-r-0 ${
                                isSticky
                                  ? 'font-semibold border-r border-white/10 text-left min-w-[220px] sticky left-0 bg-[#161619] z-10 shadow-[2px_0_5px_rgba(0,0,0,0.3)]'
                                  : 'text-center'
                              }`}
                            >
                              <span className={cellTextClass}>{formatted}</span>
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
