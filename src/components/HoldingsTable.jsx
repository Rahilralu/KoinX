import React, { useState } from 'react';
import { formatCurrency } from './GainsCards';

export default function HoldingsTable({ 
  holdings, 
  loading, 
  selectedIds, 
  onSelectRow, 
  onSelectAll, 
  currency 
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isViewAll, setIsViewAll] = useState(false);

  // Fallback logo URL
  const defaultLogo = "https://koinx-statics.s3.ap-south-1.amazonaws.com/currencies/DefaultCoin.svg";

  // Handle broken images gracefully
  const handleImageError = (e) => {
    e.target.src = defaultLogo;
  };

  // Filter holdings based on search query
  const filteredHoldings = holdings.filter(h => {
    const query = searchQuery.toLowerCase();
    return (
      h.coin.toLowerCase().includes(query) ||
      h.coinName.toLowerCase().includes(query)
    );
  });

  // Limit shown rows unless "View All" is toggled
  const displayedHoldings = isViewAll ? filteredHoldings : filteredHoldings.slice(0, 5);

  // Check if all displayed items are selected
  const isAllSelected = 
    displayedHoldings.length > 0 && 
    displayedHoldings.every(h => selectedIds.includes(h.coin + '-' + h.coinName));

  const handleSelectAllToggle = () => {
    const ids = displayedHoldings.map(h => h.coin + '-' + h.coinName);
    onSelectAll(ids, !isAllSelected);
  };

  // Render a skeleton loading state
  if (loading) {
    return (
      <div className="holdings-wrapper">
        <div className="holdings-header">
          <h3 className="holdings-title">Holdings</h3>
        </div>
        <div className="table-state-wrapper">
          <div className="spinner"></div>
          <p className="table-state-text">Fetching holdings from Coingecko...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="holdings-wrapper">
      <div className="holdings-header">
        <h3 className="holdings-title">Holdings</h3>
        
        <div className="holdings-controls">
          {/* Real-time Search Box */}
          <div className="search-input-wrapper">
            <svg 
              className="search-icon" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor" 
              strokeWidth="2.5"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input 
              type="text" 
              placeholder="Search assets (e.g. BTC, ETH)" 
              className="search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Responsive Table Container */}
      <div className="table-responsive">
        {filteredHoldings.length === 0 ? (
          <div className="table-state-wrapper">
            <p className="table-state-text">No holdings match your search query.</p>
          </div>
        ) : (
          <table className="holdings-table">
            <thead>
              <tr>
                <th className="checkbox-cell">
                  <label className="custom-checkbox">
                    <input 
                      type="checkbox" 
                      checked={isAllSelected}
                      onChange={handleSelectAllToggle}
                    />
                    <span className="checkbox-checkmark"></span>
                  </label>
                </th>
                <th>Asset</th>
                <th>Holdings <span style={{ textTransform: 'none', fontSize: '9px', display: 'block', color: 'var(--text-muted)' }}>Current Market Rate</span></th>
                <th>Total Current Value</th>
                <th>Short-term</th>
                <th>Long-term</th>
                <th style={{ textAlign: 'right' }}>Amount to Sell</th>
              </tr>
            </thead>
            <tbody>
              {displayedHoldings.map((asset) => {
                const id = asset.coin + '-' + asset.coinName;
                const isSelected = selectedIds.includes(id);
                
                // Dynamic calculations
                const totalValue = asset.totalHolding * asset.currentPrice;
                const stcgGain = asset.stcg.gain;
                const ltcgGain = asset.ltcg.gain;

                return (
                  <tr key={id} className={isSelected ? 'row-selected' : ''}>
                    {/* Checkbox */}
                    <td className="checkbox-cell">
                      <label className="custom-checkbox">
                        <input 
                          type="checkbox" 
                          checked={isSelected}
                          onChange={() => onSelectRow(id)}
                        />
                        <span className="checkbox-checkmark"></span>
                      </label>
                    </td>

                    {/* Asset Info */}
                    <td>
                      <div className="asset-cell">
                        <div className="coin-logo-wrapper">
                          <img 
                            src={asset.logo || defaultLogo} 
                            alt={asset.coin} 
                            className="coin-logo"
                            onError={handleImageError}
                          />
                        </div>
                        <div className="coin-details">
                          <span className="coin-name">{asset.coinName}</span>
                          <span className="coin-symbol">{asset.coin}</span>
                        </div>
                      </div>
                    </td>

                    {/* Holdings & Average */}
                    <td>
                      <div className="holdings-cell">
                        <span className="holdings-amount">
                          {asset.totalHolding.toLocaleString('en-IN', { maximumFractionDigits: 8 })} {asset.coin}
                        </span>
                        <span className="holdings-rate">
                          {formatCurrency(asset.currentPrice, currency)}/{asset.coin}
                        </span>
                      </div>
                    </td>

                    {/* Total Current Value */}
                    <td>
                      <span className="holdings-amount">
                        {formatCurrency(totalValue, currency)}
                      </span>
                    </td>

                    {/* Short-Term Gains */}
                    <td>
                      <div className="gain-cell">
                        <span className={`gain-value ${stcgGain > 0 ? 'positive' : stcgGain < 0 ? 'negative' : ''}`}>
                          {stcgGain > 0 ? '+' : ''}{formatCurrency(stcgGain, currency)}
                        </span>
                        <span className="gain-balance">
                          {asset.stcg.balance.toLocaleString('en-IN', { maximumFractionDigits: 8 })} {asset.coin}
                        </span>
                      </div>
                    </td>

                    {/* Long-Term Gains */}
                    <td>
                      <div className="gain-cell">
                        <span className={`gain-value ${ltcgGain > 0 ? 'positive' : ltcgGain < 0 ? 'negative' : ''}`}>
                          {ltcgGain > 0 ? '+' : ''}{formatCurrency(ltcgGain, currency)}
                        </span>
                        <span className="gain-balance">
                          {asset.ltcg.balance.toLocaleString('en-IN', { maximumFractionDigits: 8 })} {asset.coin}
                        </span>
                      </div>
                    </td>

                    {/* Amount to Sell */}
                    <td style={{ textAlign: 'right' }}>
                      <span className="sell-cell">
                        {isSelected ? (
                          `${asset.totalHolding.toLocaleString('en-IN', { maximumFractionDigits: 8 })} ${asset.coin}`
                        ) : (
                          <span className="sell-hyphen">-</span>
                        )}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      {/* Footer view stats & toggle */}
      <div className="holdings-footer">
        <button 
          className="view-all-btn" 
          onClick={() => setIsViewAll(!isViewAll)}
        >
          {isViewAll ? 'Show less' : 'View all'}
        </button>
        
        <span className="footer-stats">
          Showing {displayedHoldings.length} of {filteredHoldings.length} assets 
          {searchQuery && ' (filtered)'}
        </span>
      </div>
    </div>
  );
}
