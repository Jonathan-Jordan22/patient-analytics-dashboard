import React from "react";

interface ExportButtonsProps {
  onExportCSV: () => void;
  onExportPDF: () => void;
}

const ExportButtons: React.FC<ExportButtonsProps> = ({
  onExportCSV,
  onExportPDF,
}) => {
  return (
    <div className="flex space-x-2">
      <button
        onClick={onExportCSV}
        className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
      >
        <span className="mr-2">📊</span>
        Export CSV
      </button>
      <button
        onClick={onExportPDF}
        className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
      >
        <span className="mr-2">📄</span>
        Export PDF
      </button>
    </div>
  );
};

export default ExportButtons;
