import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Settings, Target, Store, Save } from 'lucide-react';

const Configuracoes = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { metas, metasLoja, usuarios, updateMeta, addMeta, updateMetaLoja } = useData();
  const [metasForm, setMetasForm] = useState({});
  const [metasLojaForm, setMetasLojaForm] = useState({});

  useEffect(() => {
    if (!user) {
      navigate('/login');
    } else if (user.role === 'vendedor') {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  useEffect(() => {
    // Inicializar formulários com dados existentes
    const metasObj = {};
    metas.forEach((meta) => {
      metasObj[meta.userId] = {
        metaTotal: meta.metaTotal,
        vendidoAcumulado: meta.vendidoAcumulado,
      };
    });
    setMetasForm(metasObj);

    const metasLojaObj = {};
    metasLoja.forEach((meta) => {
      metasLojaObj[meta.id] = {
        metaTotal: meta.metaTotal,
        vendidoAcumulado: meta.vendidoAcumulado,
      };
    });
    setMetasLojaForm(metasLojaObj);
  }, [metas, metasLoja]);

  if (!user) return null;

  const handleSaveMetas = () => {
    Object.entries(metasForm).forEach(([userId, values]) => {
      const metaExistente = metas.find((m) => m.userId === userId);
      if (metaExistente) {
        updateMeta(metaExistente.id, values);
      } else {
        const usuario = usuarios.find((u) => u.id === userId);
        if (usuario) {
          addMeta({
            userId,
            nome: usuario.nome,
            loja: usuario.loja,
            mesReferencia: new Date().toISOString().slice(0, 7),
            ...values,
          });
        }
      }
    });
    alert('Metas individuais atualizadas com sucesso!');
  };

  const handleSaveMetasLoja = () => {
    Object.entries(metasLojaForm).forEach(([id, values]) => {
      updateMetaLoja(id, values);
    });
    alert('Metas de loja atualizadas com sucesso!');
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  const vendedores = usuarios.filter((u) => u.role === 'vendedor');

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
          <Settings className="h-8 w-8" />
          Configurações
        </h1>
        <p className="text-muted-foreground">Gerencie metas individuais e por loja</p>
      </div>

      <Tabs defaultValue="individuais" className="space-y-6">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="individuais">Metas Individuais</TabsTrigger>
          <TabsTrigger value="lojas">Metas por Loja</TabsTrigger>
        </TabsList>

        <TabsContent value="individuais" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Metas Individuais dos Vendedores
              </CardTitle>
              <CardDescription>
                Configure as metas e atualize o vendido acumulado de cada vendedor
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {vendedores.map((vendedor) => {
                const metaAtual = metas.find((m) => m.userId === vendedor.id);
                const formValues = metasForm[vendedor.id] || {
                  metaTotal: metaAtual?.metaTotal || 0,
                  vendidoAcumulado: metaAtual?.vendidoAcumulado || 0,
                };

                return (
                  <Card key={vendedor.id} className="border-muted">
                    <CardHeader>
                      <CardTitle className="text-lg">{vendedor.nome}</CardTitle>
                      <CardDescription>{vendedor.loja}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor={`meta-${vendedor.id}`}>Meta Total (R$)</Label>
                          <Input
                            id={`meta-${vendedor.id}`}
                            type="number"
                            step="0.01"
                            value={formValues.metaTotal}
                            onChange={(e) =>
                              setMetasForm({
                                ...metasForm,
                                [vendedor.id]: {
                                  ...formValues,
                                  metaTotal: parseFloat(e.target.value) || 0,
                                },
                              })
                            }
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor={`vendido-${vendedor.id}`}>Vendido Acumulado (R$)</Label>
                          <Input
                            id={`vendido-${vendedor.id}`}
                            type="number"
                            step="0.01"
                            value={formValues.vendidoAcumulado}
                            onChange={(e) =>
                              setMetasForm({
                                ...metasForm,
                                [vendedor.id]: {
                                  ...formValues,
                                  vendidoAcumulado: parseFloat(e.target.value) || 0,
                                },
                              })
                            }
                          />
                        </div>
                      </div>
                      <div className="mt-3 text-sm text-muted-foreground">
                        Percentual: {formValues.metaTotal > 0
                          ? ((formValues.vendidoAcumulado / formValues.metaTotal) * 100).toFixed(1)
                          : 0}%
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
              <Button onClick={handleSaveMetas} className="w-full">
                <Save className="mr-2 h-4 w-4" />
                Salvar Metas Individuais
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="lojas" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Store className="h-5 w-5" />
                Metas por Loja
              </CardTitle>
              <CardDescription>
                Configure as metas e atualize o vendido acumulado de cada loja
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {metasLoja.map((meta) => {
                const formValues = metasLojaForm[meta.id] || {
                  metaTotal: meta.metaTotal,
                  vendidoAcumulado: meta.vendidoAcumulado,
                };

                return (
                  <Card key={meta.id} className="border-muted">
                    <CardHeader>
                      <CardTitle className="text-lg">{meta.loja}</CardTitle>
                      <CardDescription>Meta do mês atual</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor={`meta-loja-${meta.id}`}>Meta Total (R$)</Label>
                          <Input
                            id={`meta-loja-${meta.id}`}
                            type="number"
                            step="0.01"
                            value={formValues.metaTotal}
                            onChange={(e) =>
                              setMetasLojaForm({
                                ...metasLojaForm,
                                [meta.id]: {
                                  ...formValues,
                                  metaTotal: parseFloat(e.target.value) || 0,
                                },
                              })
                            }
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor={`vendido-loja-${meta.id}`}>Vendido Acumulado (R$)</Label>
                          <Input
                            id={`vendido-loja-${meta.id}`}
                            type="number"
                            step="0.01"
                            value={formValues.vendidoAcumulado}
                            onChange={(e) =>
                              setMetasLojaForm({
                                ...metasLojaForm,
                                [meta.id]: {
                                  ...formValues,
                                  vendidoAcumulado: parseFloat(e.target.value) || 0,
                                },
                              })
                            }
                          />
                        </div>
                      </div>
                      <div className="mt-3 text-sm text-muted-foreground">
                        Percentual: {formValues.metaTotal > 0
                          ? ((formValues.vendidoAcumulado / formValues.metaTotal) * 100).toFixed(1)
                          : 0}%
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
              <Button onClick={handleSaveMetasLoja} className="w-full">
                <Save className="mr-2 h-4 w-4" />
                Salvar Metas de Loja
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Configuracoes;

