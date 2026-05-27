import React from 'react';

export default function HowItWorksModal({ onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>How Tax Loss Harvesting Works</h3>
          <button className="close-btn" onClick={onClose} aria-label="Close modal">&times;</button>
        </div>
        
        <div className="modal-body">
          <p>
            Tax-Loss Harvesting is the practice of selling cryptocurrencies or other assets at a loss to offset capital gains tax liabilities on other profitable investments.
          </p>
          
          <div className="modal-step">
            <div className="step-num">1</div>
            <div className="step-text">
              <h4>Identify Portfolio Losses</h4>
              <p>Scan your holdings to find assets whose current prices are lower than their average buy prices. These have unrealized losses.</p>
            </div>
          </div>

          <div className="modal-step">
            <div className="step-num">2</div>
            <div className="step-text">
              <h4>Select and Sell Assets</h4>
              <p>By selling these assets at their current market rate, you realize these losses on paper (making them "realized capital losses").</p>
            </div>
          </div>

          <div className="modal-step">
            <div className="step-num">3</div>
            <div className="step-text">
              <h4>Offset Capital Gains</h4>
              <p>Under tax rules, your realized capital losses can offset your realized capital gains. Short-term losses offset short-term gains, and long-term losses offset long-term gains.</p>
            </div>
          </div>

          <div className="modal-step">
            <div className="step-num">4</div>
            <div className="step-text">
              <h4>Reduce Tax Liability</h4>
              <p>By offsetting your profits with these harvested losses, your overall net taxable gains drop, which directly reduces the amount of tax you owe.</p>
            </div>
          </div>

          <div className="modal-step">
            <div className="step-num">5</div>
            <div className="step-text">
              <h4>Re-invest / Maintain Exposure</h4>
              <p>You can re-invest the proceeds into other assets to maintain market exposure. Note: some tax authorities enforce "Wash-Sale" rules that require waiting 30 days before buying back the identical asset.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
