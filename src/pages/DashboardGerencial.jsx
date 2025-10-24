import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Progress } from '../components/ui/progress';
import { TrendingUp, Target, Store, Users } from 'lucide-react';

const DashboardGerencial = () => {
  const { user } = useAuth();
  const { metas, metasLoja } = useData();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
    } else if (user.role === 'vendedor') {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  if (!user) return null;

  const metaTotal = metas.reduce((sum, m) => sum + m.metaTotal, 0);
  const vendidoTotal = metas.reduce((sum, m) => sum + m.vendidoAcumulado, 0);
  const percentualTotal = metaTotal > 0 ? (vendidoTotal / metaTotal) * 100 : 0;

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  const getPerformanceColor = (percentual) => {
    if (percentual < 60) return 'text-destructive';
    if (percentual < 80) return 'text-yellow-600';
    return 'text-green-600';
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Dashboard Gerencial</h1>
        <p className="text-muted-foreground">Visão consolidada da rede de lojas</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-primary/30 bg-gradient-to-br from-primary/5 to-transparent hover:shadow-lg transition-shadow">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2 text-muted-foreground">
              <Target className="h-4 w-4 text-primary" />
              Meta Total da Rede
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">
              {formatCurrency(metaTotal)}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {metas.length} vendedores ativos
            </p>
          </CardContent>
        </Card>

        <Card className="border-secondary/30 bg-gradient-to-br from-secondary/5 to-transparent hover:shadow-lg transition-shadow">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2 text-muted-foreground">
              <TrendingUp className="h-4 w-4 text-secondary" />
              Vendido Acumulado
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-secondary">
              {formatCurrency(vendidoTotal)}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {percentualTotal.toFixed(1)}% da meta total
            </p>
          </CardContent>
        </Card>

        <Card className="border-accent/30 bg-gradient-to-br from-accent/10 to-transparent hover:shadow-lg transition-shadow">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2 text-muted-foreground">
              <Store className="h-4 w-4 text-accent-foreground" />
              % Alcançado Geral
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold mb-2">{percentualTotal.toFixed(1)}%</div>
            <Progress value={percentualTotal} className="h-2" />
          </CardContent>
        </Card>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4">Performance por Loja</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {metasLoja.map((loja) => {
            const percentual = loja.metaTotal > 0 ? (loja.vendidoAcumulado / loja.metaTotal) * 100 : 0;
            const faltam = loja.metaTotal - loja.vendidoAcumulado;

            return (
              <Card
                key={loja.id}
                className={`border-2 hover:shadow-xl transition-all ${
                  percentual < 60 ? 'border-destructive/50' : 'border-border'
                }`}
              >
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Store className="h-5 w-5" />
                    {loja.loja}
                  </CardTitle>
                  <CardDescription>
                    <span className={`text-2xl font-bold ${getPerformanceColor(percentual)}`}>
                      {percentual.toFixed(1)}%
                    </span>
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Progress value={percentual} className="h-2" />
                  <div className="text-sm space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Meta:</span>
                      <span className="font-semibold">{formatCurrency(loja.metaTotal)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Vendido:</span>
                      <span className="font-semibold text-green-600">{formatCurrency(loja.vendidoAcumulado)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Faltam:</span>
                      <span className="font-semibold text-orange-600">{formatCurrency(faltam)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4">Metas Individuais</h2>
        <div className="grid gap-4">
          {metas.map((meta) => {
            const percentual = meta.metaTotal > 0 ? (meta.vendidoAcumulado / meta.metaTotal) * 100 : 0;

            return (
              <Card key={meta.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Users className="h-5 w-5" />
                        {meta.nome}
                      </CardTitle>
                      <CardDescription>{meta.loja}</CardDescription>
                    </div>
                    <span className={`text-2xl font-bold ${getPerformanceColor(percentual)}`}>
                      {percentual.toFixed(1)}%
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Progress value={percentual} className="h-2" />
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground text-xs">Meta</p>
                      <p className="font-semibold">{formatCurrency(meta.metaTotal)}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs">Vendido</p>
                      <p className="font-semibold text-green-600">{formatCurrency(meta.vendidoAcumulado)}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs">Faltam</p>
                      <p className="font-semibold text-orange-600">
                        {formatCurrency(meta.metaTotal - meta.vendidoAcumulado)}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default DashboardGerencial;

