import React from 'react'
import './Billing.css'
import {Strings} from '../../constants/strings'
import {ReactComponent as Download} from '../../assets/export.svg'

const Billing: React.FC = () => {
  const billingHistory = [
    {date: 'Oct 1, 2025', amount: '$49.00', status: 'Paid'},
    {date: 'Sep 1, 2025', amount: '$49.00', status: 'Paid'},
    {date: 'Aug 1, 2025', amount: '$49.00', status: 'Paid'},
  ]

  return (
    <div className="billing-container">
      <div className="billing-section">
        <h1
          style={{
            fontSize: 16,
            marginBottom: 3,
            fontWeight: 500,
            color: '#0A0A0A',
          }}
        >
          {Strings.BILLING.BillingSub}
        </h1>
        <p
          style={{
            color: '#717182',
            fontSize: 16,
            fontWeight: 400,
            marginTop: 7,
          }}
        >
          {Strings.BILLING.ManageYourSub}
        </p>

        <div className="subscription-plan">
          <div className="plan-top">
            <div className="plan-details">
              <h3>{Strings.BILLING.ProPlan}</h3>
              <p>{Strings.BILLING.UnlimitedTest}</p>
            </div>
            <div className="plan-price">
              <span className="price">$49</span>
              <span className="per-month">{Strings.BILLING.PerMonth}</span>
            </div>
          </div>

          <button className="manage-subscription-btn">
            {Strings.BILLING.ManageSub}
          </button>
        </div>
      </div>

      <div className="billing-section">
        <h1>{Strings.BILLING.PaymentMethod}</h1>
        <div className="payment-method">
          <div className="card-details">
            <span className="card-brand">VISA</span>
            <div className="card-info">
              <span className="card-number">•••• •••• •••• 4242</span>
              <span className="card-expiry">Expires 12/2026</span>
            </div>
            {/* <span>•••• •••• •••• 4242</span>
            <span className="card-expiry">Expires 12/2026</span> */}
          </div>
          <button className="update-payment-btn">Update</button>
        </div>
      </div>

      <div className="billing-section">
        <h1>{Strings.BILLING.BillingHistory}</h1>
        {/* <div className="billing-history-list">
          {billingHistory.map((item, index) => (
            <div className="billing-history-item" key={index}>
              <span>{item.date}</span>
              <span>{item.amount}</span>
              <span className="status-paid">{item.status}</span>
              <button className="download-invoice-btn">
                <Download />
              </button>
            </div>
          ))}
        </div> */}
        <div className="billing-history">
          {billingHistory.map((item, index) => (
            // <div className="billing-history-item" key={index}>
            //   <div className="billing-date">{item.date}</div>
            //   <div className="billing-amount">{item.amount}</div>
            //   <div className="billing-status">{item.status}</div>
            //   <button className="download-invoice-btn">
            //     <Download/>
            //   </button>
            // </div>
            <div className="billing-history-item" key={index}>
              <div className="billing-left">
                <span className="billing-date">{item.date}</span>
                <span className="billing-amount">{item.amount}</span>
              </div>

              <div className="billing-right">
                <span className="billing-status">{item.status}</span>
                <button className="download-invoice-btn">
                  <Download/>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Billing
