import { useParams, useNavigate } from 'react-router-dom';
import { useData } from '../contexts/DataContext';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { ArrowLeft, ExternalLink } from 'lucide-react';

const Campanha = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { campanhas } = useData();

  const campanha = campanhas.find((c) => c.id === id);

  if (!campanha) {
    return (
      <div className="space-y-8">
        <Button variant="outline" onClick={() => navigate(-1)}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Voltar
        </Button>
        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">
            Campanha não encontrada
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <Button variant="outline" onClick={() => navigate(-1)}>
        <ArrowLeft className="mr-2 h-4 w-4" />
        Voltar
      </Button>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-6">
          {campanha.urlFotoCapa && (
            <div className="aspect-video w-full overflow-hidden rounded-lg border shadow-lg">
              <img
                src={campanha.urlFotoCapa}
                alt={campanha.titulo}
                className="w-full h-full object-cover"
              />
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div>
            <h1 className="text-4xl font-bold mb-4">{campanha.titulo}</h1>
            <p className="text-xl text-muted-foreground mb-6">{campanha.descricaoCurta}</p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Descrição Completa</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
                {campanha.descricaoCompleta}
              </p>
            </CardContent>
          </Card>

          {campanha.urlVideo && (
            <Card>
              <CardHeader>
                <CardTitle>Vídeo da Campanha</CardTitle>
              </CardHeader>
              <CardContent>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => window.open(campanha.urlVideo, '_blank')}
                >
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Assistir Vídeo
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default Campanha;

