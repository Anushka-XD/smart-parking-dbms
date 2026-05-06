import React from 'react';

export default function DataTable({ columns, data, loading = false }) {
  if (loading) {
    return (
      <div className="flex justify-center py-8">
        <div className="w-8 h-8 border-2 border-neon-cyan border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="text-center py-8 text-neon-cyan/50 font-tech">
        No data available
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-neon-cyan/30 bg-neon-dark/40">
            {columns.map((col) => (
              <th
                key={col.key}
                className="px-4 py-3 text-left text-neon-cyan font-tech text-sm"
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <tr
              key={idx}
              className="border-b border-neon-cyan/10 hover:bg-neon-cyan/5 transition-colors group"
            >
              {columns.map((col) => (
                <td
                  key={col.key}
                  className="px-4 py-3 text-neon-cyan/70 font-tech text-sm group-hover:text-neon-cyan transition-colors"
                >
                  {col.render ? col.render(row[col.key], row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
