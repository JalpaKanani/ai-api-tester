import React from 'react'
import './Chart.css'

interface PassFailChartProps {
  passed: number
  failed: number
}

const PassFailChart: React.FC<PassFailChartProps> = ({passed, failed}) => {
  const total = passed + failed
  const passPercentage = total ? ((passed / total) * 100).toFixed(1) : '0'
  const failPercentage = (100 - parseFloat(passPercentage)).toFixed(1)
  const passAngle = (360 * parseFloat(passPercentage)) / 100

  return (
    <div className="chart-card">
      <h3>Pass vs Fail Distribution</h3>
      <div className="donut-chart">
        <div
          className="chart-center"
          style={{
            background: `conic-gradient(#22c55e 0deg ${passAngle}deg, #ef4444 ${passAngle}deg 360deg)`,
          }}
        >
          <div className="center-text">{passPercentage}%</div>
          <div className="center-subtext">Pass Rate</div>
        </div>

        <div className="chart-legend">
          <div className="legend-item">
            <div className="legend-color passed"></div>
            <span>
              Passed: {passed} ({passPercentage}%)
            </span>
          </div>
          <div className="legend-item">
            <div className="legend-color failed"></div>
            <span>
              Failed: {failed} ({failPercentage}%)
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PassFailChart
