import logo from './assets/logo.png';
import React, { useState } from 'react';
import {
  Construction, Factory, Database, Eye, EyeOff, Search,
  Home, Globe, ChevronRight, ChevronDown, Compass, Plus, Minus,
  MousePointer2, PencilLine
} from 'lucide-react';
import './App.css';

function App() {
  const [isOpen, setIsOpen] = useState(true);
  const [isAnalysisOpen, setIsAnalysisOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('infra');
  const [selectedIcon, setSelectedIcon] = useState('infra_principal');

  const [layers, setLayers] = useState({
    hubs: { active: true },
    biomassa: { active: true, expanded: false, sublayers: { existentes: true, planejada: true } },
    gas: { active: true, expanded: false, sublayers: { escoamento: true, distribuicao: true, transporte: true, polos: true } },
    hidreletrica: {
      active: true, expanded: false,
      sublayers: { cgh_ex: true, cgh_pl: true, pch_ex: true, pch_pl: true, uhe_ex: true, uhe_pl: true, lt_ex: true, lt_pl: true, isolados: true, sin: true }
    },
    estados: { active: true }
  });

  const sidebarConfigs = {
    infra: { titulo: "INFRAESTRUTURA", icones: [{ id: 'infra_principal', label: 'INFRA', icon: <Construction size={24} /> }] },
    industria: { titulo: "INDÚSTRIA", icones: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'].map(l => ({ id: l, label: l, icon: <Factory size={24} /> })) },
    pid: { titulo: "PID", icones: ['I', 'J', 'K'].map(l => ({ id: l, label: l, icon: <Database size={24} /> })) }
  };

  const handleIconClick = (id) => {
    if (selectedIcon === id && isOpen) {
      setIsOpen(false);
    } else {
      setSelectedIcon(id);
      setIsOpen(true);
    }
  };

  const toggleExpand = (key) => setLayers({ ...layers, [key]: { ...layers[key], expanded: !layers[key].expanded } });

  const toggleParentVisibility = (key) => {
    const newState = !layers[key].active;
    const newSublayers = layers[key].sublayers ? { ...layers[key].sublayers } : null;
    if (newSublayers) Object.keys(newSublayers).forEach(sub => newSublayers[sub] = newState);
    setLayers({ ...layers, [key]: { ...layers[key], active: newState, sublayers: newSublayers } });
  };

  const toggleSublayer = (parentKey, subKey) => {
    setLayers(prevLayers => ({
      ...prevLayers,
      [parentKey]: {
        ...prevLayers[parentKey],
        sublayers: {
          ...prevLayers[parentKey].sublayers,
          [subKey]: !prevLayers[parentKey].sublayers[subKey]
        }
      }
    }));
  };

  return (
    <div className="pid-app-container">
      <header className="pid-header">
        <div className="header-col left">
          <img src={logo} alt="Logo PID" className="pid-logo-img" />        
        </div>
        <nav className="header-col center">
          <div className="main-nav">
            <button className="nav-link">Início</button>
            <button className={`nav-link ${activeTab === 'infra' ? 'active' : ''}`} onClick={() => { setActiveTab('infra'); setSelectedIcon('infra_principal'); setIsOpen(true) }}>Infraestrutura</button>
            <button className={`nav-link ${activeTab === 'industria' ? 'active' : ''}`} onClick={() => { setActiveTab('industria'); setSelectedIcon('A'); setIsOpen(true) }}>Indústria</button>
            <button className={`nav-link ${activeTab === 'pid' ? 'active' : ''}`} onClick={() => { setActiveTab('pid'); setSelectedIcon('I'); setIsOpen(true) }}>Pid</button>
            <button className="nav-link">Saiba mais</button>
          </div>
        </nav>
        <div className="header-col right">
          <div className="lang-switch-pill"><div className="pill-active">PT</div><div className="pill-inactive">EN</div></div>
        </div>
      </header>

      <div className="pid-viewport">
        <aside className="gfw-icon-strip">
          {sidebarConfigs[activeTab].icones.map((item) => (
            <div key={item.id} className={`gfw-icon-wrapper ${selectedIcon === item.id && isOpen ? 'active' : ''}`} onClick={() => handleIconClick(item.id)}>
              {item.icon}<span className="icon-label">{item.label}</span>
            </div>
          ))}
        </aside>

        <div className="gfw-panel-container">
          <div className={`gfw-panel ${!isOpen ? 'hidden' : ''}`}>
            <div className="panel-header-tabs">
              <span className="p-tab active">CAMADAS E LEGENDAS</span>
            </div>
            <div className="panel-scroll-area">

              {/* CONTEÚDO ABA INFRAESTRUTURA */}
              {activeTab === 'infra' && (
                <>
                  <div className="sidebar-section">
                    <label className="section-label">FILTRAR POR ESTADO</label>
                    <select className="pid-select-regional">
                      <option>Brasil (Todos os Estados)</option>
                    </select>
                  </div>

                  <div className="layer-item-container">
                    <div className="layer-main-row">
                      <div className="layer-info-left">
                        <span className="layer-icon-symbol purple-circle"></span>
                        <span className="layer-name-text">Hubs de Descarbonização</span>
                      </div>
                      <button className="visibility-eye" onClick={() => toggleParentVisibility('hubs')}>
                        {layers.hubs.active ? <Eye size={18} color="#FA441A" /> : <EyeOff size={18} color="#ccc" />}
                      </button>
                    </div>
                  </div>

                  <div className="layer-item-container">
                    <div className="layer-main-row" onClick={() => toggleExpand('biomassa')}>
                      <div className="layer-info-left">
                        {layers.biomassa.expanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                        <span className="layer-name-text">Biomassa</span>
                      </div>
                      <button className="visibility-eye" onClick={(e) => { e.stopPropagation(); toggleParentVisibility('biomassa') }}>
                        {layers.biomassa.active ? <Eye size={18} color="#FA441A" /> : <EyeOff size={18} color="#ccc" />}
                      </button>
                    </div>
                    {layers.biomassa.expanded && (
                      <div className="sublayer-list">
                        <div className="sublayer-row">
                          <div className="sublayer-info-left">
                            <span className="layer-icon-symbol yellow-circle"></span>
                            <span className="sublayer-name">Existentes</span>
                          </div>
                          <button className="visibility-eye" onClick={() => toggleSublayer('biomassa', 'existentes')}>
                            {layers.biomassa.sublayers.existentes ? <Eye size={14} color="#FA441A" /> : <EyeOff size={14} color="#ccc" />}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="layer-item-container">
                    <div className="layer-main-row" onClick={() => toggleExpand('gas')}>
                      <div className="layer-info-left">
                        {layers.gas.expanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                        <span className="layer-name-text">Gás</span>
                      </div>
                      <button className="visibility-eye" onClick={(e) => { e.stopPropagation(); toggleParentVisibility('gas') }}>
                        {layers.gas.active ? <Eye size={18} color="#FA441A" /> : <EyeOff size={18} color="#ccc" />}
                      </button>
                    </div>
                    {layers.gas.expanded && (
                      <div className="sublayer-list">
                        {['escoamento', 'distribuicao', 'transporte'].map(s => (
                          <div key={s} className="sublayer-row">
                            <div className="sublayer-info-left">
                              <span className="layer-icon-symbol green-line"></span>
                              <span className="sublayer-name">Gasodutos de {s}</span>
                            </div>
                            <button className="visibility-eye" onClick={() => toggleSublayer('gas', s)}>
                              {layers.gas.sublayers[s] ? <Eye size={14} color="#FA441A" /> : <EyeOff size={14} color="#ccc" />}
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="layer-item-container">
                    <div className="layer-main-row" onClick={() => toggleExpand('hidreletrica')}>
                      <div className="layer-info-left">
                        {layers.hidreletrica.expanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                        <span className="layer-name-text">Hidrelétrica</span>
                      </div>
                      <button className="visibility-eye" onClick={(e) => { e.stopPropagation(); toggleParentVisibility('hidreletrica') }}>
                        {layers.hidreletrica.active ? <Eye size={18} color="#FA441A" /> : <EyeOff size={18} color="#ccc" />}
                      </button>
                    </div>
                    {layers.hidreletrica.expanded && (
                      <div className="sublayer-list">
                        <div className="sublayer-row">
                          <div className="sublayer-info-left">
                            <span className="layer-icon-symbol blue-circle"></span>
                            <span className="sublayer-name">Usinas Existentes</span>
                          </div>
                          <button className="visibility-eye" onClick={() => toggleSublayer('hidreletrica', 'uhe_ex')}>
                            {layers.hidreletrica.sublayers.uhe_ex ? <Eye size={14} color="#FA441A" /> : <EyeOff size={14} color="#ccc" />}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="layer-item-container">
                    <div className="layer-main-row">
                      <div className="layer-info-left">
                        <span className="layer-icon-symbol grey-line"></span>
                        <span className="layer-name-text">Estados brasileiros</span>
                      </div>
                      <button className="visibility-eye" onClick={() => toggleParentVisibility('estados')}>
                        {layers.estados.active ? <Eye size={18} color="#FA441A" /> : <EyeOff size={18} color="#ccc" />}
                      </button>
                    </div>
                  </div>
                </>
              )}

              {/* CONTEÚDO ABA INDÚSTRIA - COM NOVOS FILTROS */}
              {activeTab === 'industria' && (
                <>
                  <div className="sidebar-section">
                    <label className="section-label">FILTRAR POR ESTADO</label>
                    <select className="pid-select-regional">
                      <option>Brasil (Todos os Estados)</option>
                      <option>Minas Gerais</option>
                      <option>Bahia</option>
                    </select>
                  </div>
                  <div className="sidebar-section">
                    <label className="section-label">TIPO DE INDÚSTRIA</label>
                    <select className="pid-select-regional">
                      <option>Todos</option>
                      <option>Aço</option>
                      <option>Alimentícia</option>
                      <option>Alumínio</option>
                      <option>Cimenteira</option>
                      <option>Fertilizantes</option>
                    </select>
                  </div>
                  <div className="lorem-content">
                    <div className="layer-item-container">
                      <div className="layer-main-row">
                        <div className="layer-info-left"><ChevronRight size={14} /><span className="layer-name-text">Unidades Fabris</span></div>
                        <button className="visibility-eye"><EyeOff size={18} color="#ccc" /></button>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* CONTEÚDO ABA PID */}
              {activeTab === 'pid' && (
                <div className="lorem-content">
                  <div className="sidebar-section">
                    <label className="section-label">FILTRAR POR CATEGORIA</label>
                    <select className="pid-select-regional"><option>Carregando opções...</option></select>
                  </div>
                  <div className="layer-item-container">
                    <div className="layer-main-row">
                      <div className="layer-info-left"><ChevronRight size={14} /><span className="layer-name-text">Camada PID Lorem</span></div>
                      <button className="visibility-eye"><EyeOff size={18} color="#ccc" /></button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {activeTab === 'pid' && (
            <div className={`pid-card-analysis ${!isAnalysisOpen ? 'minimized' : ''}`}>
              <div className="panel-header-tabs" onClick={() => setIsAnalysisOpen(!isAnalysisOpen)}>
                <span className="p-tab active">ANÁLISE RÁPIDA</span>
                {isAnalysisOpen ? <ChevronDown size={16} color="#03254D" /> : <ChevronRight size={16} color="#03254D" />}
              </div>
              <div className="analysis-content">
                <h4>Analise e acompanhe mudanças</h4>
                <div className="card-icons-row">
                  <div className="card-tool"><MousePointer2 size={24} /><p>CLICAR NA CAMADA</p></div>
                  <div className="card-tool"><PencilLine size={24} /><p>DESENHAR ÁREA</p></div>
                </div>
                <select className="card-select"><option>Limites políticos</option></select>
              </div>
            </div>
          )}
        </div>

        <main className="pid-map">
          <div className="map-utility-controls">
            <div className="map-data-labels">
              <div className="zoom-info">zoom: 2.00</div>
              <div className="coords-info">lat, lon: -15.79, -47.88</div>
            </div>
            <div className="controls-row-container">
              <div className="horizontal-action-bar">
                <button className="action-btn"><Search size={18} /></button>
                <button className="action-btn"><Home size={18} /></button>
                <button className="action-btn"><Plus size={18} /></button>
                <button className="action-btn"><Minus size={18} /></button>
                <button className="action-btn active"><Globe size={18} /></button>
              </div>
              <div className="compass-btn"><Compass size={24} /></div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;