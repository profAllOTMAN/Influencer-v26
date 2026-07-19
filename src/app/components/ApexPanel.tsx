import React from 'react';
import Chart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';

interface ApexPanelProps {
  label: string;
  title: string;
  value?: string;
  type: 'area' | 'bar' | 'donut' | 'radialBar';
  series: ApexAxisChartSeries | ApexNonAxisChartSeries;
  options: ApexOptions;
  height?: number;
}

const baseOptions: ApexOptions = {
  chart: {
    fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    toolbar: { show: false },
    animations: {
      enabled: true,
      speed: 650,
      animateGradually: { enabled: true, delay: 90 },
      dynamicAnimation: { enabled: true, speed: 350 }
    }
  },
  colors: ['#1677ff', '#13c2c2', '#52c41a', '#faad14', '#eb2f96', '#722ed1'],
  dataLabels: { enabled: false },
  grid: { borderColor: '#f0f0f0', strokeDashArray: 4 },
  legend: {
    fontSize: '12px',
    labels: { colors: 'rgba(0,0,0,0.65)' },
    markers: { width: 8, height: 8, radius: 8 }
  },
  stroke: { curve: 'smooth', width: 2 },
  tooltip: {
    theme: 'dark',
    style: { fontSize: '12px' },
    x: { show: true }
  },
  xaxis: {
    labels: { style: { colors: 'rgba(0,0,0,0.45)', fontSize: '11px' } },
    axisBorder: { show: false },
    axisTicks: { show: false }
  },
  yaxis: {
    labels: { style: { colors: 'rgba(0,0,0,0.45)', fontSize: '11px' } }
  }
};

const ApexPanel: React.FC<ApexPanelProps> = ({ label, title, value, type, series, options, height = 240 }) => (
  <div className="bg-white rounded-lg border border-[#f0f0f0] p-5 hover:shadow-[0_1px_2px_-2px_rgba(0,0,0,0.16),0_3px_6px_0_rgba(0,0,0,0.12)] transition-shadow min-w-0">
    <div className="flex items-start justify-between gap-4 mb-3">
      <div className="min-w-0">
        <span className="text-[12px] text-[#1677ff] block mb-0.5">{label}</span>
        <h3 className="text-[16px] font-semibold text-[rgba(0,0,0,0.88)] leading-tight truncate">{title}</h3>
      </div>
      {value && <span className="text-[18px] font-semibold text-[#52c41a] leading-none shrink-0">{value}</span>}
    </div>
    <Chart
      type={type}
      series={series}
      height={height}
      options={{ ...baseOptions, ...options }}
    />
  </div>
);

export default ApexPanel;
