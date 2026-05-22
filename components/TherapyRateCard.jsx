import { useState, useEffect, useRef } from 'react';

const STORAGE_KEY = 'therapy-rate-card-data-v1';

const defaultData = {
  tableTitle: 'Therapy Price List',
  planTotalLabel: 'Plan Total',
  planTotalValue: '₹85,000',
  columns: [
    { id: 'therapy', label: 'Therapy', align: 'left' },
    { id: 'price', label: 'Price', align: 'center' },
    { id: 'time', label: 'Time\n/Session', align: 'center' },
    { id: 'sessions', label: 'Sessions', align: 'center' },
    { id: 'visits', label: 'Total\nVisits', align: 'center' },
    { id: 'salePrice', label: 'Sale\nPrice', align: 'center' },
    { id: 'discountedPrice', label: 'Discounted\nPrice', align: 'center' },
  ],
  rows: [
    {
      id: 'r1',
      cells: {
        therapy: 'RoboCare\n(automatic)',
        price: '₹8,000',
        time: '30 mins',
        sessions: '1',
        visits: '4',
        salePrice: '₹32,000',
        discountedPrice: '₹30,000',
      },
    },
    {
      id: 'r2',
      cells: {
        therapy: 'Red Light\nTherapy',
        price: '₹3,500',
        time: '10 mins',
        sessions: '1',
        visits: '8',
        salePrice: '₹28,000',
        discountedPrice: '₹25,000',
      },
    },
    {
      id: 'r3',
      cells: {
        therapy: 'IV Glow Drip',
        price: '₹8,000',
        time: '90 mins',
        sessions: '1',
        visits: '4',
        salePrice: '₹32,000',
        discountedPrice: '₹30,000',
      },
    },
  ],
};

const Editable = ({ value, onChange, className, style, multiline = false }) => {
  const ref = useRef(null);

  useEffect(() => {
    if (ref.current && document.activeElement !== ref.current) {
      const text = value || '';
      if (ref.current.innerText !== text) {
        ref.current.innerText = text;
      }
    }
  }, [value]);

  return (
    <span
      ref={ref}
      contentEditable
      suppressContentEditableWarning
      className={`editable ${className || ''}`}
      style={{
        whiteSpace: multiline ? 'pre-wrap' : 'pre',
        outline: 'none',
        display: 'inline-block',
        minWidth: '1ch',
        ...style,
      }}
      onBlur={(e) => {
        const newVal = e.currentTarget.innerText;
        if (newVal !== value) onChange(newVal);
      }}
      onKeyDown={(e) => {
        if (!multiline && e.key === 'Enter') {
          e.preventDefault();
          e.currentTarget.blur();
        }
      }}
    />
  );
};

const TherapyRateCard = () => {
  const [data, setData] = useState(defaultData);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.columns && parsed.rows) setData(parsed);
      }
    } catch (e) {
      // ignore
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      // ignore
    }
  }, [data, loaded]);

  const updateField = (key, value) =>
    setData((d) => ({ ...d, [key]: value }));

  const updateColumnLabel = (id, label) =>
    setData((d) => ({
      ...d,
      columns: d.columns.map((c) => (c.id === id ? { ...c, label } : c)),
    }));

  const updateCell = (rowId, colId, value) =>
    setData((d) => ({
      ...d,
      rows: d.rows.map((r) =>
        r.id === rowId
          ? { ...r, cells: { ...r.cells, [colId]: value } }
          : r
      ),
    }));

  const addRow = () => {
    const id = `r${Date.now()}`;
    const cells = {};
    data.columns.forEach((c) => {
      cells[c.id] = '';
    });
    setData((d) => ({ ...d, rows: [...d.rows, { id, cells }] }));
  };

  const removeRow = (id) =>
    setData((d) => ({ ...d, rows: d.rows.filter((r) => r.id !== id) }));

  const addColumn = () => {
    const id = `c${Date.now()}`;
    setData((d) => ({
      ...d,
      columns: [...d.columns, { id, label: 'New', align: 'center' }],
      rows: d.rows.map((r) => ({
        ...r,
        cells: { ...r.cells, [id]: '' },
      })),
    }));
  };

  const removeColumn = (id) => {
    if (!window.confirm('Remove this column and its data?')) return;
    setData((d) => ({
      ...d,
      columns: d.columns.filter((c) => c.id !== id),
      rows: d.rows.map((r) => {
        const { [id]: _drop, ...rest } = r.cells;
        return { ...r, cells: rest };
      }),
    }));
  };

  const reset = () => {
    if (!window.confirm('Reset all edits to defaults?')) return;
    setData(defaultData);
  };

  return (
    <>
      {/* Floating toolbar — hidden in print */}
      <div className="fixed top-4 right-4 z-50 flex gap-2 print:hidden">
        <button
          onClick={addRow}
          className="px-3 py-1.5 bg-blue-600 text-white rounded shadow hover:bg-blue-700 text-sm font-medium"
        >
          + Row
        </button>
        <button
          onClick={addColumn}
          className="px-3 py-1.5 bg-blue-600 text-white rounded shadow hover:bg-blue-700 text-sm font-medium"
        >
          + Column
        </button>
        <button
          onClick={() => window.print()}
          className="px-3 py-1.5 bg-gray-800 text-white rounded shadow hover:bg-gray-900 text-sm font-medium"
        >
          Print
        </button>
        <button
          onClick={reset}
          className="px-3 py-1.5 bg-white border border-gray-300 text-gray-700 rounded shadow hover:bg-gray-50 text-sm font-medium"
        >
          Reset
        </button>
      </div>

      <div
        className="relative mx-auto overflow-hidden bg-[#eaf2fb] shadow-lg print:shadow-none print:m-0"
        style={{
          width: '210mm',
          height: '297mm',
          fontFamily: 'Georgia, "Times New Roman", serif',
        }}
      >
        {/* Background image */}
        <div
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/theropycard.png')" }}
        ></div>

        {/* Main Content */}
        <div
          className="relative z-10 flex flex-col h-full"
          style={{ padding: '15mm 18mm' }}
        >
          {/* Table */}
          <div className="bg-white rounded overflow-hidden my-4 mt-[230px] shadow-sm">
            {/* Table Title Header */}
            <div className="bg-[#b8d4f0] text-center py-2">
              <h2
                className="m-0 text-[#2c3e50]"
                style={{
                  fontSize: '24px',
                  fontWeight: 400,
                  fontFamily: 'Georgia, serif',
                }}
              >
                <Editable
                  value={data.tableTitle}
                  onChange={(v) => updateField('tableTitle', v)}
                />
              </h2>
            </div>

            {/* Table */}
            <table
              className="w-full border-collapse"
              style={{ fontFamily: 'Arial, sans-serif' }}
            >
              <thead>
                <tr className="border-b border-gray-200">
                  {data.columns.map((col, i) => (
                    <th
                      key={col.id}
                      className={`group/col relative bg-white text-[#2c3e50] font-bold py-1.5 px-2 text-[13px] align-middle ${
                        i === 0 ? 'text-left pl-4' : 'text-center'
                      }`}
                    >
                      <Editable
                        value={col.label}
                        onChange={(v) => updateColumnLabel(col.id, v)}
                        multiline
                      />
                      {data.columns.length > 1 && (
                        <button
                          onClick={() => removeColumn(col.id)}
                          title="Delete column"
                          className="absolute -top-2 -right-1 opacity-0 group-hover/col:opacity-100 print:hidden w-5 h-5 rounded-full bg-red-500 hover:bg-red-600 text-white text-xs leading-none flex items-center justify-center"
                        >
                          ×
                        </button>
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.rows.map((row, ri) => (
                  <tr
                    key={row.id}
                    className={`group/row ${
                      ri < data.rows.length - 1
                        ? 'border-b border-gray-200'
                        : ''
                    }`}
                  >
                    {data.columns.map((col, ci) => (
                      <td
                        key={col.id}
                        className={`relative py-1.5 px-2 text-[13px] text-[#3a3a3a] align-middle ${
                          ci === 0 ? 'text-left pl-4' : 'text-center'
                        }`}
                      >
                        <Editable
                          value={row.cells[col.id] || ''}
                          onChange={(v) => updateCell(row.id, col.id, v)}
                          multiline={ci === 0}
                        />
                        {ci === 0 && data.rows.length > 1 && (
                          <button
                            onClick={() => removeRow(row.id)}
                            title="Delete row"
                            className="absolute -left-6 top-1/2 -translate-y-1/2 opacity-0 group-hover/row:opacity-100 print:hidden w-5 h-5 rounded-full bg-red-500 hover:bg-red-600 text-white text-xs leading-none flex items-center justify-center"
                          >
                            ×
                          </button>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Plan Total */}
          <h2
            className="text-center text-[#3a3a3a] mt-6 mb-4"
            style={{
              fontSize: '40px',
              fontWeight: 400,
              fontFamily: 'Georgia, serif',
            }}
          >
            <Editable
              value={data.planTotalLabel}
              onChange={(v) => updateField('planTotalLabel', v)}
            />
            <span>: </span>
            <Editable
              value={data.planTotalValue}
              onChange={(v) => updateField('planTotalValue', v)}
            />
          </h2>
        </div>
      </div>
    </>
  );
};

export default TherapyRateCard;
