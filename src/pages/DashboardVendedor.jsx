import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Progress } from '../components/ui/progress';
import { TrendingUp, Target, Store, Calendar } from 'lucide-react';

const DashboardVendedor = () => {
  const { user } = useAuth();
  const { metas, metasLoja, campanhas } = useData();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
    } else if (user.role !== 'vendedor') {
      navigate('/dashboard-gerencial');
    }
  }, [user, navigate]);

  if (!user) return null;

  const metaVendedor = metas.find((m) => m.userId === user.id) || {
    metaTotal: 0,
    vendidoAcumulado: 0,
  };

  const metaLoja = metasLoja.find((m) => m.loja === user.loja) || {
    metaTotal: 0,
    vendidoAcumulado: 0,
  };

  const percentualAlcancado = metaVendedor.metaTotal > 0
    ? (metaVendedor.vendidoAcumulado / metaVendedor.metaTotal) * 100
    : 0;

  const percentualLoja = metaLoja.metaTotal > 0
    ? (metaLoja.vendidoAcumulado / metaLoja.metaTotal) * 100
    : 0;

  const metaPendente = metaVendedor.metaTotal - metaVendedor.vendidoAcumulado;

  const calcularMediaDiaria = () => {
    const hoje = new Date();
    const ultimoDiaMes = new Date(hoje.getFullYear(), hoje.getMonth() + 1, 0);
    const diasRestantes = ultimoDiaMes.getDate() - hoje.getDate() + 1;

    if (diasRestantes <= 0) return 0;

    return metaPendente / diasRestantes;
  };

  const mediaDiaria = calcularMediaDiaria();

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Olá, {user.nome}!</h1>
        <p className="text-muted-foreground">Acompanhe seu desempenho e metas</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-primary/30 bg-gradient-to-br from-primary/5 to-transparent hover:shadow-lg transition-shadow">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2 text-muted-foreground">
              <TrendingUp className="h-4 w-4 text-primary" />
              % Alcançado
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary mb-2">
              {percentualAlcancado.toFixed(1)}%
            </div>
            <Progress value={percentualAlcancado} className="h-2" />
          </CardContent>
        </Card>

        <Card className="border-secondary/30 bg-gradient-to-br from-secondary/5 to-transparent hover:shadow-lg transition-shadow">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2 text-muted-foreground">
              <Target className="h-4 w-4 text-secondary" />
              Meta Pendente
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-secondary mb-1">
              {formatCurrency(metaPendente)}
            </div>
            <p className="text-xs text-muted-foreground">
              Meta total: {formatCurrency(metaVendedor.metaTotal)}
            </p>
          </CardContent>
        </Card>

        <Card className="border-accent/30 bg-gradient-to-br from-accent/10 to-transparent hover:shadow-lg transition-shadow">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2 text-muted-foreground">
              <Calendar className="h-4 w-4 text-accent-foreground" />
              Média Diária Necessária
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold mb-1">
              {formatCurrency(mediaDiaria)}
            </div>
            <p className="text-xs text-muted-foreground">
              Para atingir a meta do mês
            </p>
          </CardContent>
        </Card>

        <Card className="border-primary/30 bg-gradient-to-br from-primary/10 to-transparent hover:shadow-lg transition-shadow">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2 text-muted-foreground">
              <Store className="h-4 w-4 text-primary" />
              Progresso da Loja
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold mb-2">{percentualLoja.toFixed(1)}%</div>
            <Progress value={percentualLoja} className="h-2 mb-1" />
            <p className="text-xs text-muted-foreground">{user.loja}</p>
          </CardContent>
        </Card>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4">Campanhas Ativas</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {campanhas.map((campanha) => (
            <Card
              key={campanha.id}
              className="cursor-pointer hover:shadow-xl transition-all hover:-translate-y-1 overflow-hidden group"
              onClick={() => navigate(`/campanha/${campanha.id}`)}
            >
              {campanha.urlFotoCapa && (
                <div className="aspect-video w-full overflow-hidden">
                  <img
                    src={campanha.urlFotoCapa}
                    alt={campanha.titulo}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              )}
              <CardHeader>
                <CardTitle className="text-lg">{campanha.titulo}</CardTitle>
                <CardDescription>{campanha.descricaoCurta}</CardDescription>
              </CardHeader>
            </Card>
          ))}
          {campanhas.length === 0 && (
            <Card className="col-span-full">
              <CardContent className="py-12 text-center text-muted-foreground">
                Nenhuma campanha ativa no momento
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardVendedor;

