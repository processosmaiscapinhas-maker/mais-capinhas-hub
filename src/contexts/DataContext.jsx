import { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext(null);

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

export const DataProvider = ({ children }) => {
  const [metas, setMetas] = useState([]);
  const [metasLoja, setMetasLoja] = useState([]);
  const [campanhas, setCampanhas] = useState([]);
  const [treinamentos, setTreinamentos] = useState([]);
  const [solicitacoesVendedor, setSolicitacoesVendedor] = useState([]);
  const [solicitacoesGerencial, setSolicitacoesGerencial] = useState([]);
  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    // Carregar dados do localStorage ou inicializar com dados mock
    loadData();
  }, []);

  const loadData = () => {
    // Metas individuais
    const savedMetas = localStorage.getItem('metas');
    if (savedMetas) {
      setMetas(JSON.parse(savedMetas));
    } else {
      const initialMetas = [
        {
          id: '1',
          userId: '1',
          nome: 'João Vendedor',
          loja: 'Loja Centro',
          metaTotal: 50000,
          vendidoAcumulado: 32000,
          mesReferencia: '2025-10',
        },
      ];
      setMetas(initialMetas);
      localStorage.setItem('metas', JSON.stringify(initialMetas));
    }

    // Metas por loja
    const savedMetasLoja = localStorage.getItem('metasLoja');
    if (savedMetasLoja) {
      setMetasLoja(JSON.parse(savedMetasLoja));
    } else {
      const initialMetasLoja = [
        { id: '1', loja: 'Loja Centro', metaTotal: 150000, vendidoAcumulado: 95000, mesReferencia: '2025-10' },
        { id: '2', loja: 'Loja Shopping', metaTotal: 200000, vendidoAcumulado: 140000, mesReferencia: '2025-10' },
        { id: '3', loja: 'Loja Norte', metaTotal: 120000, vendidoAcumulado: 75000, mesReferencia: '2025-10' },
      ];
      setMetasLoja(initialMetasLoja);
      localStorage.setItem('metasLoja', JSON.stringify(initialMetasLoja));
    }

    // Campanhas
    const savedCampanhas = localStorage.getItem('campanhas');
    if (savedCampanhas) {
      setCampanhas(JSON.parse(savedCampanhas));
    } else {
      const initialCampanhas = [
        {
          id: '1',
          titulo: 'Black Friday 2025',
          descricaoCurta: 'Descontos de até 70% em capinhas selecionadas',
          descricaoCompleta: 'Campanha especial de Black Friday com descontos imperdíveis!',
          urlFotoCapa: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800',
          urlVideo: '',
        },
      ];
      setCampanhas(initialCampanhas);
      localStorage.setItem('campanhas', JSON.stringify(initialCampanhas));
    }

    // Treinamentos
    const savedTreinamentos = localStorage.getItem('treinamentos');
    if (savedTreinamentos) {
      setTreinamentos(JSON.parse(savedTreinamentos));
    } else {
      const initialTreinamentos = [
        {
          id: '1',
          titulo: 'Manual de Vendas',
          descricao: 'Guia completo para vendedores',
          tipoRecurso: 'pdf',
          urlRecurso: '#',
          urlCapa: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400',
        },
      ];
      setTreinamentos(initialTreinamentos);
      localStorage.setItem('treinamentos', JSON.stringify(initialTreinamentos));
    }

    // Solicitações Vendedor
    const savedSolicitacoesVendedor = localStorage.getItem('solicitacoesVendedor');
    if (savedSolicitacoesVendedor) {
      setSolicitacoesVendedor(JSON.parse(savedSolicitacoesVendedor));
    } else {
      const initialSolicitacoesVendedor = [
        {
          id: '1',
          titulo: 'Solicitar Material Promocional',
          descricao: 'Banners e displays para loja',
          tipoRecurso: 'formulario',
          urlRecurso: '#',
          urlCapa: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400',
        },
      ];
      setSolicitacoesVendedor(initialSolicitacoesVendedor);
      localStorage.setItem('solicitacoesVendedor', JSON.stringify(initialSolicitacoesVendedor));
    }

    // Solicitações Gerencial
    const savedSolicitacoesGerencial = localStorage.getItem('solicitacoesGerencial');
    if (savedSolicitacoesGerencial) {
      setSolicitacoesGerencial(JSON.parse(savedSolicitacoesGerencial));
    } else {
      const initialSolicitacoesGerencial = [
        {
          id: '1',
          titulo: 'Relatórios Gerenciais',
          descricao: 'Acesso aos relatórios de performance',
          tipoRecurso: 'link',
          urlRecurso: '#',
          urlCapa: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400',
        },
      ];
      setSolicitacoesGerencial(initialSolicitacoesGerencial);
      localStorage.setItem('solicitacoesGerencial', JSON.stringify(initialSolicitacoesGerencial));
    }

    // Usuários
    const savedUsuarios = localStorage.getItem('usuarios');
    if (savedUsuarios) {
      setUsuarios(JSON.parse(savedUsuarios));
    } else {
      const initialUsuarios = [
        { id: '1', nome: 'João Vendedor', email: 'vendedor@maiscapinhas.com', role: 'vendedor', loja: 'Loja Centro' },
        { id: '2', nome: 'Maria Gerente', email: 'gerente@maiscapinhas.com', role: 'gerente_geral', loja: 'Todas' },
        { id: '3', nome: 'Carlos Admin', email: 'admin@maiscapinhas.com', role: 'administrativo', loja: 'Todas' },
      ];
      setUsuarios(initialUsuarios);
      localStorage.setItem('usuarios', JSON.stringify(initialUsuarios));
    }
  };

  const updateMeta = (metaId, updates) => {
    const updatedMetas = metas.map((m) => (m.id === metaId ? { ...m, ...updates } : m));
    setMetas(updatedMetas);
    localStorage.setItem('metas', JSON.stringify(updatedMetas));
  };

  const addMeta = (meta) => {
    const newMeta = { ...meta, id: Date.now().toString() };
    const updatedMetas = [...metas, newMeta];
    setMetas(updatedMetas);
    localStorage.setItem('metas', JSON.stringify(updatedMetas));
  };

  const updateMetaLoja = (metaLojaId, updates) => {
    const updatedMetasLoja = metasLoja.map((m) => (m.id === metaLojaId ? { ...m, ...updates } : m));
    setMetasLoja(updatedMetasLoja);
    localStorage.setItem('metasLoja', JSON.stringify(updatedMetasLoja));
  };

  const addCampanha = (campanha) => {
    const newCampanha = { ...campanha, id: Date.now().toString() };
    const updatedCampanhas = [...campanhas, newCampanha];
    setCampanhas(updatedCampanhas);
    localStorage.setItem('campanhas', JSON.stringify(updatedCampanhas));
  };

  const updateCampanha = (campanhaId, updates) => {
    const updatedCampanhas = campanhas.map((c) => (c.id === campanhaId ? { ...c, ...updates } : c));
    setCampanhas(updatedCampanhas);
    localStorage.setItem('campanhas', JSON.stringify(updatedCampanhas));
  };

  const deleteCampanha = (campanhaId) => {
    const updatedCampanhas = campanhas.filter((c) => c.id !== campanhaId);
    setCampanhas(updatedCampanhas);
    localStorage.setItem('campanhas', JSON.stringify(updatedCampanhas));
  };

  const addTreinamento = (treinamento) => {
    const newTreinamento = { ...treinamento, id: Date.now().toString() };
    const updatedTreinamentos = [...treinamentos, newTreinamento];
    setTreinamentos(updatedTreinamentos);
    localStorage.setItem('treinamentos', JSON.stringify(updatedTreinamentos));
  };

  const updateTreinamento = (treinamentoId, updates) => {
    const updatedTreinamentos = treinamentos.map((t) => (t.id === treinamentoId ? { ...t, ...updates } : t));
    setTreinamentos(updatedTreinamentos);
    localStorage.setItem('treinamentos', JSON.stringify(updatedTreinamentos));
  };

  const deleteTreinamento = (treinamentoId) => {
    const updatedTreinamentos = treinamentos.filter((t) => t.id !== treinamentoId);
    setTreinamentos(updatedTreinamentos);
    localStorage.setItem('treinamentos', JSON.stringify(updatedTreinamentos));
  };

  const addSolicitacao = (solicitacao, tipo) => {
    const newSolicitacao = { ...solicitacao, id: Date.now().toString() };
    if (tipo === 'vendedor') {
      const updated = [...solicitacoesVendedor, newSolicitacao];
      setSolicitacoesVendedor(updated);
      localStorage.setItem('solicitacoesVendedor', JSON.stringify(updated));
    } else {
      const updated = [...solicitacoesGerencial, newSolicitacao];
      setSolicitacoesGerencial(updated);
      localStorage.setItem('solicitacoesGerencial', JSON.stringify(updated));
    }
  };

  const updateSolicitacao = (solicitacaoId, updates, tipo) => {
    if (tipo === 'vendedor') {
      const updated = solicitacoesVendedor.map((s) => (s.id === solicitacaoId ? { ...s, ...updates } : s));
      setSolicitacoesVendedor(updated);
      localStorage.setItem('solicitacoesVendedor', JSON.stringify(updated));
    } else {
      const updated = solicitacoesGerencial.map((s) => (s.id === solicitacaoId ? { ...s, ...updates } : s));
      setSolicitacoesGerencial(updated);
      localStorage.setItem('solicitacoesGerencial', JSON.stringify(updated));
    }
  };

  const deleteSolicitacao = (solicitacaoId, tipo) => {
    if (tipo === 'vendedor') {
      const updated = solicitacoesVendedor.filter((s) => s.id !== solicitacaoId);
      setSolicitacoesVendedor(updated);
      localStorage.setItem('solicitacoesVendedor', JSON.stringify(updated));
    } else {
      const updated = solicitacoesGerencial.filter((s) => s.id !== solicitacaoId);
      setSolicitacoesGerencial(updated);
      localStorage.setItem('solicitacoesGerencial', JSON.stringify(updated));
    }
  };

  const addUsuario = (usuario) => {
    const newUsuario = { ...usuario, id: Date.now().toString() };
    const updatedUsuarios = [...usuarios, newUsuario];
    setUsuarios(updatedUsuarios);
    localStorage.setItem('usuarios', JSON.stringify(updatedUsuarios));
  };

  const updateUsuario = (usuarioId, updates) => {
    const updatedUsuarios = usuarios.map((u) => (u.id === usuarioId ? { ...u, ...updates } : u));
    setUsuarios(updatedUsuarios);
    localStorage.setItem('usuarios', JSON.stringify(updatedUsuarios));
  };

  const deleteUsuario = (usuarioId) => {
    const updatedUsuarios = usuarios.filter((u) => u.id !== usuarioId);
    setUsuarios(updatedUsuarios);
    localStorage.setItem('usuarios', JSON.stringify(updatedUsuarios));
  };

  const value = {
    metas,
    metasLoja,
    campanhas,
    treinamentos,
    solicitacoesVendedor,
    solicitacoesGerencial,
    usuarios,
    updateMeta,
    addMeta,
    updateMetaLoja,
    addCampanha,
    updateCampanha,
    deleteCampanha,
    addTreinamento,
    updateTreinamento,
    deleteTreinamento,
    addSolicitacao,
    updateSolicitacao,
    deleteSolicitacao,
    addUsuario,
    updateUsuario,
    deleteUsuario,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};

