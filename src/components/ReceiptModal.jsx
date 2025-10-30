import './ReceiptModal.css'

function ReceiptModal({ receipt, onClose }) {
  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content receipt-modal" onClick={(e) => e.stopPropagation()}>
        <div className="receipt-header">
          <div className="success-icon">✓</div>
          <h2>Order Confirmed!</h2>
          <p>Thank you for your purchase</p>
        </div>

        <div className="receipt-body">
          <div className="receipt-info">
            <div className="info-row">
              <span className="label">Order Number:</span>
              <span className="value order-number">{receipt.orderNumber}</span>
            </div>
            <div className="info-row">
              <span className="label">Date:</span>
              <span className="value">{formatDate(receipt.timestamp)}</span>
            </div>
            <div className="info-row">
              <span className="label">Customer:</span>
              <span className="value">{receipt.customerName}</span>
            </div>
            <div className="info-row">
              <span className="label">Email:</span>
              <span className="value">{receipt.customerEmail}</span>
            </div>
          </div>

          <div className="receipt-items">
            <h3>Order Items</h3>
            <table className="items-table">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Qty</th>
                  <th>Price</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {receipt.items.map((item, index) => (
                  <tr key={index}>
                    <td>{item.name}</td>
                    <td>{item.quantity}</td>
                    <td>₹{item.price.toLocaleString('en-IN')}</td>
                    <td>₹{(item.price * item.quantity).toLocaleString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="total-row">
                  <td colSpan="3"><strong>Total Amount</strong></td>
                  <td><strong>₹{receipt.total.toLocaleString('en-IN')}</strong></td>
                </tr>
              </tfoot>
            </table>
          </div>

          <div className="receipt-message">
            <p>🎉 {receipt.message}</p>
          </div>

          <div className="receipt-note">
            <p>
              A confirmation email has been sent to <strong>{receipt.customerEmail}</strong>
            </p>
            <p className="mock-note">
              * This is a demonstration. No actual payment was processed.
            </p>
          </div>
        </div>

        <div className="receipt-footer">
          <button onClick={onClose} className="btn btn-primary">
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  )
}

export default ReceiptModal

