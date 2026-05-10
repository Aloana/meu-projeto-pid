import React, { useState } from 'react';
import './App.css';

function App() {
  // Estados principais
  const [isOpen, setIsOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('infra');
  const [isFilterMinimized, setIsFilterMinimized] = useState(false);

  // Estado das camadas com a lógica de herança e ícones únicos
  const [layers, setLayers] = useState({
    biomassa: { 
      active: true,
      expanded: true, 
      sublayers: { existente: true, planejada: true } 
    },
    hubs: { active: true }
  });

  // Função para abrir/fechar o painel ao clicar no ícone lateral (Toggle)
  const toggleSidebar = (tabId) => {
    if (activeTab === tabId && isOpen) {
      setIsOpen(false);
    } else {
      setActiveTab(tabId);
      setIsOpen(true);
    }
  };

  const toggleExpand = (key) => {
    setLayers({ ...layers, [key]: { ...layers[key], expanded: !layers[key].expanded } });
  };

  // Lógica de Herança: Clicar no pai (olhinho da Biomassa) afeta todos os filhos
  const toggleParentVisibility = (key) => {
    const newState = !layers[key].active;
    const newSublayers = { ...layers[key].sublayers };
    
    if (layers[key].sublayers) {
      Object.keys(newSublayers).forEach(sub => {
        newSublayers[sub] = newState;
      });
    }

    setLayers({
      ...layers,
      [key]: {
        ...layers[key],
        active: newState,
        sublayers: newSublayers
      }
    });
  };

  const toggleSublayerVisibility = (parentKey, sublayerKey) => {
    const newSublayers = {
      ...layers[parentKey].sublayers,
      [sublayerKey]: !layers[parentKey].sublayers[sublayerKey]
    };

    // Se pelo menos uma subcamada estiver ativa, o pai aparece como ativo
    const isAnySubActive = Object.values(newSublayers).some(val => val === true);

    setLayers({
      ...layers,
      [parentKey]: {
        ...layers[parentKey],
        active: isAnySubActive,
        sublayers: newSublayers
      }
    });
  };

  return (
    <div className="pid-app-container">
      {/* HEADER CORRIGIDO (FONTE MONTSERRAT E UMA LINHA) */}
      <header className="pid-header">
        <div className="header-col left">
          <div className="logo-capsule">
            <div className="logo-circle"></div>
            <div className="logo-text">plataforma interativa de descarbonização</div>
          </div>
        </div>
        <nav className="header-col center">
          <div className="main-nav">
            <a href="#" className="nav-link">Início</a>
            <a href="#" className="nav-link active">Infraestrutura</a>
            <a href="#" className="nav-link">Indústrias</a>
            <a href="#" className="nav-link">PID</a>
            <a href="#" className="nav-link">Saiba mais</a>
          </div>
        </nav>
        <div className="header-col right">
          <div className="lang-switch-pill">
            <div className="pill-active">PT</div>
            <div className="pill-inactive">EN</div>
          </div>
        </div>
      </header>

      <div className="pid-viewport">
        {/* SIDEBAR AZUL - AGORA COM FUNÇÃO TOGGLE */}
        <aside className="gfw-icon-strip">
          <div 
            className={`gfw-icon-wrapper ${activeTab === 'infra' && isOpen ? 'active' : ''}`} 
            onClick={() => toggleSidebar('infra')}
          >
            <span className="icon-emoji">🏗️</span>
            <span className="icon-label">INFRA</span>
          </div>
          <div 
            className={`gfw-icon-wrapper ${activeTab === 'analise' && isOpen ? 'active' : ''}`} 
            onClick={() => toggleSidebar('analise')}
          >
            <span className="icon-emoji">📊</span>
            <span className="icon-label">ANÁLISE</span>
          </div>
        </aside>

        {/* PAINEL DE CAMADAS */}
        <div className={`gfw-panel-container ${isOpen ? 'open' : 'closed'}`}>
          <div className="gfw-panel">
            <div className="panel-header-tabs">
              <span className="p-tab active">CAMADAS E LEGENDAS</span>
            </div>
            
            <div className="panel-scroll-area">
              <div className="sidebar-section">
                <label className="section-label">FILTRAR POR ESTADO</label>
                <select className="pid-select-regional">
                  <option>Brasil (Todos os Estados)</option>
                  <option>Minas Gerais</option>
                  <option>Bahia</option>
                  <option>São Paulo</option>
                </select>
              </div>

              {/* HUBS */}
              <div className="layer-item-container">
                <div className="layer-main-row">
                  <div className="layer-info-left">
                    <span className="layer-icon-symbol purple-dot"></span>
                    <span className="layer-name-text">Hubs de Descarbonização</span>
                  </div>
                  <button className={`visibility-eye ${layers.hubs.active ? 'active' : ''}`} 
                          onClick={() => setLayers({...layers, hubs: {active: !layers.hubs.active}})}>
                    {layers.hubs.active ? '👁️' : '🙈'}
                  </button>
                </div>
              </div>

              {/* BIOMASSA */}
              <div className="layer-item-container">
                <div className="layer-main-row">
                  <div className="layer-info-left" onClick={() => toggleExpand('biomassa')}>
                    <span className={`arrow-toggle ${layers.biomassa.expanded ? 'down' : ''}`}>▶</span>
                    <span className="layer-name-text">Biomassa</span>
                  </div>
                  <button className={`visibility-eye ${layers.biomassa.active ? 'active' : ''}`} 
                          onClick={() => toggleParentVisibility('biomassa')}>
                    {layers.biomassa.active ? '👁️' : '🙈'}
                  </button>
                </div>

                {layers.biomassa.expanded && (
                  <div className="sublayer-box">
                    <div className="sublayer-row">
                      <div className="sublayer-info-left">
                        <span className="sublayer-type-icon">🏭</span>
                        <span className="sublayer-name">Existente</span>
                      </div>
                      <button 
                        className={`visibility-eye small ${layers.biomassa.sublayers.existente ? 'active' : ''}`}
                        onClick={() => toggleSublayerVisibility('biomassa', 'existente')}
                      >
                        {layers.biomassa.sublayers.existente ? '👁️' : '🙈'}
                      </button>
                    </div>
                    <div className="sublayer-row">
                      <div className="sublayer-info-left">
                        <span className="sublayer-type-icon">🌱</span>
                        <span className="sublayer-name">Planejada</span>
                      </div>
                      <button 
                        className={`visibility-eye small ${layers.biomassa.sublayers.planejada ? 'active' : ''}`}
                        onClick={() => toggleSublayerVisibility('biomassa', 'planejada')}
                      >
                        {layers.biomassa.sublayers.planejada ? '👁️' : '🙈'}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* CARD DE ANÁLISE RÁPIDA 
        <div className={`gfw-filter-card-floating ${isOpen ? 'pushed' : 'docked'} ${isFilterMinimized ? 'minimized' : ''}`}>
          <div className="card-header-tabs" onClick={() => setIsFilterMinimized(!isFilterMinimized)}>
            <span className="c-tab active">ANÁLISE RÁPIDA</span>
          </div>
          <div className="card-content">
            <h4>ANALYZE AND TRACK CHANGE</h4>
            <div className="card-icons-row">
              <div className="card-tool"><span>🖱️</span><p>CLICK LAYER</p></div>
              <div className="card-tool"><span>✏️</span><p>DRAW SHAPE</p></div>
            </div>
            <select className="card-select"><option>Political boundaries</option></select>
          </div>
        </div>*/}

        <main className="pid-map">
          <div className="map-utility-controls">
            <div className="map-data-labels">
              <div className="zoom-info">zoom: 2.00</div>
              <div className="coords-info">lat, lon: -15.79, -47.88</div>
            </div>
            <div className="controls-row-container">
              <div className="horizontal-action-bar">
                <button className="action-btn">🔍</button>
                <button className="action-btn">🏠</button>
                <button className="action-btn">＋</button>
                <button className="action-btn">－</button>
                <button className="action-btn active">🌐</button>
              </div>
              <div className="compass-btn">🧭</div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;