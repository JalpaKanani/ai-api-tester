// import React from 'react'

// interface MetricCardProps {
//   title: string
//   value: string | number
//   icon: React.ReactNode
//   color: 'blue' | 'green' | 'purple'
//   isLoading?: boolean
// }

// const MetricCard: React.FC<MetricCardProps> = ({
//   title,
//   value,
//   icon,
//   color,
//   isLoading = false,
// }) => {
//   return (
//     <div className="metric-card">
//       <div className={`metric-icon ${color}`}>{icon}</div>
//       <div className="metric-content">
//         <h3 className="metric-title">{title}</h3>
//         <p className="metric-value">
//           {isLoading ? <div className="loading-skeleton">--</div> : value}
//         </p>
//       </div>
//     </div>
//   )
// }

// export default MetricCard

import React from 'react'

interface MetricCardProps {
  title: string
  value: string | number
  icon: React.ReactNode
  color?: 'blue' | 'green' | 'purple'
  isLoading?: boolean
}

const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  icon,
  color = 'blue',
  isLoading = false,
}) => {
  return (
    // <div className="metric-card">
    //   <div className="metric-header">
    //     <h3 className="metric-title">{title}</h3>
    //     <div className={`metric-icon ${color}`}>{icon}</div>
    //   </div>
    //   <p className="metric-value">
    //     {isLoading ? <span className="loading-skeleton">--</span> : value}
    //   </p>
    // </div>
    <div className="metric-card">
      <div className="metric-header">
        <h3 className="metric-title">{title}</h3>
        <div className='metric-icon'>{icon}</div>
      </div>
      <p className="metric-value">
        {isLoading ? <span className="loading-skeleton">--</span> : value}
      </p>
    </div>
  )
}

export default MetricCard
