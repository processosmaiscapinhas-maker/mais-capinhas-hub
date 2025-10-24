import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { BookOpen, Plus, Trash2, Edit, FileText, Video, Link as LinkIcon } from 'lucide-react';

const Treinamentos = () => {
  const { user } = useAuth();
  const { treinamentos, addTreinamento, updateTreinamento, deleteTreinamento } = useData();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    titulo: '',
    descricao: '',
    tipoRecurso: 'pdf',
    urlRecurso: '',
    urlCapa: '',
  });

  const isGerencial = user?.role === 'gerente_geral' || user?.role === 'administrativo';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      updateTreinamento(editingId, formData);
    } else {
      addTreinamento(formData);
    }
    setIsDialogOpen(false);
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      titulo: '',
      descricao: '',
      tipoRecurso: 'pdf',
      urlRecurso: '',
      urlCapa: '',
    });
    setEditingId(null);
  };

  const handleEdit = (treinamento) => {
    setFormData(treinamento);
    setEditingId(treinamento.id);
    setIsDialogOpen(true);
  };

  const handleDelete = (id) => {
    if (confirm('Tem certeza que deseja excluir este treinamento?')) {
      deleteTreinamento(id);
    }
  };

  const getTipoIcon = (tipo) => {
    switch (tipo) {
      case 'pdf':
        return <FileText className="h-5 w-5" />;
      case 'video':
        return <Video className="h-5 w-5" />;
      case 'link':
        return <LinkIcon className="h-5 w-5" />;
      default:
        return <BookOpen className="h-5 w-5" />;
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold mb-2">Treinamentos e Manuais</h1>
          <p className="text-muted-foreground">Acesse materiais de apoio e capacitação</p>
        </div>
        {isGerencial && (
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={resetForm}>
                <Plus className="mr-2 h-4 w-4" />
                Novo Treinamento
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>{editingId ? 'Editar' : 'Novo'} Treinamento</DialogTitle>
                <DialogDescription>
                  Preencha os dados do material de treinamento
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="titulo">Título</Label>
                  <Input
                    id="titulo"
                    value={formData.titulo}
                    onChange={(e) => setFormData({ ...formData, titulo: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="descricao">Descrição</Label>
                  <Textarea
                    id="descricao"
                    value={formData.descricao}
                    onChange={(e) => setFormData({ ...formData, descricao: e.target.value })}
                    rows={3}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="tipoRecurso">Tipo de Recurso</Label>
                    <select
                      id="tipoRecurso"
                      value={formData.tipoRecurso}
                      onChange={(e) => setFormData({ ...formData, tipoRecurso: e.target.value })}
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <option value="pdf">PDF</option>
                      <option value="video">Vídeo</option>
                      <option value="link">Link</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="urlRecurso">URL do Recurso</Label>
                    <Input
                      id="urlRecurso"
                      type="url"
                      value={formData.urlRecurso}
                      onChange={(e) => setFormData({ ...formData, urlRecurso: e.target.value })}
                      placeholder="https://..."
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="urlCapa">URL da Imagem de Capa</Label>
                  <Input
                    id="urlCapa"
                    type="url"
                    value={formData.urlCapa}
                    onChange={(e) => setFormData({ ...formData, urlCapa: e.target.value })}
                    placeholder="https://..."
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancelar
                  </Button>
                  <Button type="submit">{editingId ? 'Atualizar' : 'Criar'}</Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {treinamentos.map((treinamento) => (
          <Card
            key={treinamento.id}
            className="group hover:shadow-xl transition-all hover:-translate-y-1 overflow-hidden"
          >
            {treinamento.urlCapa && (
              <div className="aspect-video w-full overflow-hidden bg-muted">
                <img
                  src={treinamento.urlCapa}
                  alt={treinamento.titulo}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            )}
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                {getTipoIcon(treinamento.tipoRecurso)}
                {treinamento.titulo}
              </CardTitle>
              <CardDescription>{treinamento.descricao}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => window.open(treinamento.urlRecurso, '_blank')}
                >
                  <BookOpen className="mr-2 h-4 w-4" />
                  Acessar
                </Button>
                {isGerencial && (
                  <>
                    <Button variant="outline" size="icon" onClick={() => handleEdit(treinamento)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handleDelete(treinamento.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
        {treinamentos.length === 0 && (
          <Card className="col-span-full">
            <CardContent className="py-12 text-center text-muted-foreground">
              <BookOpen className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Nenhum treinamento disponível</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Treinamentos;

