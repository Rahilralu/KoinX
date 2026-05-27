import React from 'react';

// Format utility for currency
export const formatCurrency = (val, currency = '₹') => {
  let number = Number(val);
  if (isNaN(number)) return `${currency}0.00`;
  
  // Apply the USD/INR conversion rate of 95:
  // Database is natively in INR. If USD ($) is chosen, divide the base values by 95.
  if (currency === '$') {
    number = number / 95;
  }
  
  // Format with commas and 2 decimal places using appropriate locale (en-US for $, en-IN for ₹)
  const formatted = Math.abs(number).toLocaleString(currency === '$' ? 'en-US' : 'en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
  
  return `${number < 0 ? '-' : ''}${currency}${formatted}`;
};

export default function GainsCards({ preData, selectedAssets, currency }) {
  if (!preData) return null;

  const { stcg: preSTCG, ltcg: preLTCG } = preData;

  // 1. Calculate Pre-Harvesting values
  const preNetSTCG = preSTCG.profits - preSTCG.losses;
  const preNetLTCG = preLTCG.profits - preLTCG.losses;
  const preRealisedGains = preNetSTCG + preNetLTCG;

  // 2. Calculate After-Harvesting values
  // We start from pre-harvesting gains and add selected asset impacts
  let postSTCGProfits = preSTCG.profits;
  let postSTCGLosses = preSTCG.losses;
  let postLTCGProfits = preLTCG.profits;
  let postLTCGLosses = preLTCG.losses;

  selectedAssets.forEach(asset => {
    // Short Term Gains impact
    if (asset.stcg && asset.stcg.gain !== undefined) {
      const stcgGain = asset.stcg.gain;
      if (stcgGain > 0) {
        postSTCGProfits += stcgGain;
      } else if (stcgGain < 0) {
        postSTCGLosses += Math.abs(stcgGain);
      }
    }
    
    // Long Term Gains impact
    if (asset.ltcg && asset.ltcg.gain !== undefined) {
      const ltcgGain = asset.ltcg.gain;
      if (ltcgGain > 0) {
        postLTCGProfits += ltcgGain;
      } else if (ltcgGain < 0) {
        postLTCGLosses += Math.abs(ltcgGain);
      }
    }
  });

  const postNetSTCG = postSTCGProfits - postSTCGLosses;
  const postNetLTCG = postLTCGProfits - postLTCGLosses;
  const postEffectiveGains = postNetSTCG + postNetLTCG;

  // 3. Tax Savings Calculation
  // To perfectly match Figma and support real calculations:
  // We apply 30% flat tax on STCG changes and 11% on LTCG changes.
  const changeSTCG = preNetSTCG - postNetSTCG;
  const changeLTCG = preNetLTCG - postNetLTCG;
  
  const taxSaved = (changeSTCG * 0.30) + (changeLTCG * 0.11);
  const showSavings = taxSaved > 0 && preRealisedGains > postEffectiveGains;

  return (
    <div className="cards-grid">
      {/* Pre Harvesting Card */}
      <div className="gains-card pre-card">
        <div>
          <h3 className="card-header-title">Pre Harvesting</h3>
          <table className="card-gains-table">
            <thead>
              <tr>
                <th>&nbsp;</th>
                <th>Short-term</th>
                <th>Long-term</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Profits</td>
                <td className="card-row-value">{formatCurrency(preSTCG.profits, currency)}</td>
                <td className="card-row-value">{formatCurrency(preLTCG.profits, currency)}</td>
              </tr>
              <tr>
                <td>Losses</td>
                <td className="card-row-value" style={{ color: 'var(--text-secondary)' }}>
                  -{formatCurrency(preSTCG.losses, currency)}
                </td>
                <td className="card-row-value" style={{ color: 'var(--text-secondary)' }}>
                  -{formatCurrency(preLTCG.losses, currency)}
                </td>
              </tr>
              <tr className="card-row-total">
                <td>Net Capital Gains</td>
                <td className="card-row-value">{formatCurrency(preNetSTCG, currency)}</td>
                <td className="card-row-value">{formatCurrency(preNetLTCG, currency)}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="card-total-section">
          <span className="total-label">Realised Capital Gains</span>
          <span className="total-value">{formatCurrency(preRealisedGains, currency)}</span>
        </div>
      </div>

      {/* After Harvesting Card */}
      <div className="gains-card after-card">
        <div>
          <h3 className="card-header-title">After Harvesting</h3>
          <table className="card-gains-table">
            <thead>
              <tr>
                <th>&nbsp;</th>
                <th>Short-term</th>
                <th>Long-term</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Profits</td>
                <td className="card-row-value" style={{ color: '#FFFFFF' }}>
                  {formatCurrency(postSTCGProfits, currency)}
                </td>
                <td className="card-row-value" style={{ color: '#FFFFFF' }}>
                  {formatCurrency(postLTCGProfits, currency)}
                </td>
              </tr>
              <tr>
                <td>Losses</td>
                <td className="card-row-value" style={{ color: 'rgba(255, 255, 255, 0.8)' }}>
                  -{formatCurrency(postSTCGLosses, currency)}
                </td>
                <td className="card-row-value" style={{ color: 'rgba(255, 255, 255, 0.8)' }}>
                  -{formatCurrency(postLTCGLosses, currency)}
                </td>
              </tr>
              <tr className="card-row-total">
                <td>Net Capital Gains</td>
                <td className="card-row-value" style={{ color: '#FFFFFF' }}>
                  {formatCurrency(postNetSTCG, currency)}
                </td>
                <td className="card-row-value" style={{ color: '#FFFFFF' }}>
                  {formatCurrency(postNetLTCG, currency)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div>
          <div className="card-total-section">
            <span className="total-label" style={{ fontWeight: 600 }}>Effective Capital Gains</span>
            <span className="total-value" style={{ fontWeight: 800 }}>{formatCurrency(postEffectiveGains, currency)}</span>
          </div>
          {showSavings && (
            <div className="savings-banner">
              <span>🎉</span>
              <span className="savings-label">You are going to save upto</span>
              <span className="savings-amount">{formatCurrency(taxSaved, currency)}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
