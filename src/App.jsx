import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import DisclaimerAccordion from './components/DisclaimerAccordion';
import HowItWorksModal from './components/HowItWorksModal';
import GainsCards from './components/GainsCards';
import HoldingsTable from './components/HoldingsTable';
import { fetchCapitalGains, fetchHoldings } from './mockData';
import './App.css';

export default function App() {
  const [capitalGains, setCapitalGains] = useState(null);
  const [holdings, setHoldings] = useState([]);
  
  // Loading states for mock APIs
  const [loadingGains, setLoadingGains] = useState(true);
  const [loadingHoldings, setLoadingHoldings] = useState(true);
  
  // State for user-selected assets (stores coin-coinName uniquely)
  const [selectedIds, setSelectedIds] = useState([]);
  
  // Natively in USD ($) only as per final design guidelines
  const currency = '$';
  
  // Modal toggle state
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Theme switcher state ('light' or 'dark')
  const [theme, setTheme] = useState('light');

  // Sync theme with body class
  useEffect(() => {
    if (theme === 'dark') {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
  }, [theme]);

  // Fetch mock API data on mount
  useEffect(() => {
    fetchCapitalGains()
      .then(data => {
        setCapitalGains(data.capitalGains);
        setLoadingGains(false);
      })
      .catch(err => {
        console.error("Error fetching capital gains:", err);
        setLoadingGains(false);
      });

    fetchHoldings()
      .then(data => {
        setHoldings(data);
        setLoadingHoldings(false);
        
        // Bonus/Polish: Pre-select Ethereum (ETH) to immediately show "After Harvesting" impact on load!
        const defaultETH = data.find(h => h.coin === 'ETH');
        if (defaultETH) {
          setSelectedIds([`${defaultETH.coin}-${defaultETH.coinName}`]);
        }
      })
      .catch(err => {
        console.error("Error fetching holdings:", err);
        setLoadingHoldings(false);
      });
  }, []);

  // Handle single row selection
  const handleSelectRow = (id) => {
    setSelectedIds(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id) 
        : [...prev, id]
    );
  };

  // Handle Select All / Deselect All for displayed rows
  const handleSelectAll = (displayedIds, shouldSelect) => {
    if (shouldSelect) {
      setSelectedIds(prev => {
        const uniqueNewIds = displayedIds.filter(id => !prev.includes(id));
        return [...prev, ...uniqueNewIds];
      });
    } else {
      setSelectedIds(prev => prev.filter(id => !displayedIds.includes(id)));
    }
  };

  // Map selected IDs back to full asset objects for gains calculations
  const selectedAssets = holdings.filter(h => 
    selectedIds.includes(h.coin + '-' + h.coinName)
  );

  return (
    <div className="app-wrapper">
      <Header theme={theme} setTheme={setTheme} />

      <main className="app-main">
        <div className="container">
          
          {/* Page Title & Interactive Utilities */}
          <div className="page-header" style={{ marginBottom: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px' }}>
              <h1 className="page-title">Tax Harvesting</h1>
              <div className="how-it-works-wrapper">
                <span className="how-it-works-link" onClick={() => setIsModalOpen(true)}>
                  How it works?
                </span>
                <div className="tooltip-box">
                  <p className="tooltip-text">
                    Lorem ipsum dolor sit amet, consectetur. Euismod id posuere nibh semper mattis scelerisque tellus. Vel mattis diam duis morbi tellus dui consectetur. <span className="tooltip-know-more" onClick={() => setIsModalOpen(true)}>Know More</span>
                  </p>
                  <div className="tooltip-arrow"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Disclaimer Accordion */}
          <DisclaimerAccordion />

          {/* Capital Gains Cards */}
          {loadingGains ? (
            <div className="cards-grid">
              <div className="gains-card pre-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div className="spinner"></div>
              </div>
              <div className="gains-card after-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div className="spinner"></div>
              </div>
            </div>
          ) : (
            <GainsCards 
              preData={capitalGains} 
              selectedAssets={selectedAssets} 
              currency={currency}
            />
          )}

          {/* Holdings Table */}
          <HoldingsTable 
            holdings={holdings}
            loading={loadingHoldings}
            selectedIds={selectedIds}
            onSelectRow={handleSelectRow}
            onSelectAll={handleSelectAll}
            currency={currency}
          />

        </div>
      </main>

      {/* Tutorial/Information Modal */}
      {isModalOpen && (
        <HowItWorksModal onClose={() => setIsModalOpen(false)} />
      )}
    </div>
  );
}
