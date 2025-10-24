import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Users as UsersIcon, Plus, Trash2, Edit, Mail, Store, Shield } from 'lucide-react';
import { Badge } from '../components/ui/badge';

const Usuarios = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { usuarios, addUsuario, updateUsuario, deleteUsuario } = useData();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    role: 'vendedor',
    loja: '',
  });

  useEffect(() => {
    if (!user) {
      navigate('/login');
    } else if (user.role === 'vendedor') {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  if (!user) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      updateUsuario(editingId, formData);
    } else {
      addUsuario(formData);
    }
    setIsDialogOpen(false);
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      nome: '',
      email: '',
      role: 'vendedor',
      loja: '',
    });
    setEditingId(null);
  };

  const handleEdit = (usuario) => {
    setFormData(usuario);
    setEditingId(usuario.id);
    setIsDialogOpen(true);
  };

  const handleDelete = (id) => {
    if (confirm('Tem certeza que deseja excluir este usuário?')) {
      deleteUsuario(id);
    }
  };

  const getRoleBadge = (role) => {
    const variants = {
      vendedor: 'default',
      gerente_geral: 'secondary',
      administrativo: 'destructive',
    };

    const labels = {
      vendedor: 'Vendedor',
      gerente_geral: 'Gerente Geral',
      administrativo: 'Administrativo',
    };

    return (
      <Badge variant={variants[role] || 'default'}>
        {labels[role] || role}
      </Badge>
    );
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold mb-2">Gerenciamento de Usuários</h1>
          <p className="text-muted-foreground">Gerencie usuários e permissões do sistema</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={resetForm}>
              <Plus className="mr-2 h-4 w-4" />
              Novo Usuário
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{editingId ? 'Editar' : 'Novo'} Usuário</DialogTitle>
              <DialogDescription>
                Preencha os dados do usuário
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="nome">Nome Completo</Label>
                <Input
                  id="nome"
                  value={formData.nome}
                  onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">E-mail</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="role">Perfil de Acesso</Label>
                  <select
                    id="role"
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <option value="vendedor">Vendedor</option>
                    <option value="gerente_geral">Gerente Geral</option>
                    <option value="administrativo">Administrativo</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="loja">Loja</Label>
                  <Input
                    id="loja"
                    value={formData.loja}
                    onChange={(e) => setFormData({ ...formData, loja: e.target.value })}
                    placeholder="Nome da loja"
                    required
                  />
                </div>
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
      </div>

      <div className="grid gap-4">
        {usuarios.map((usuario) => (
          <Card key={usuario.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <CardTitle className="flex items-center gap-3 mb-2">
                    <UsersIcon className="h-5 w-5" />
                    {usuario.nome}
                    {getRoleBadge(usuario.role)}
                  </CardTitle>
                  <CardDescription className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      {usuario.email}
                    </div>
                    <div className="flex items-center gap-2">
                      <Store className="h-4 w-4" />
                      {usuario.loja}
                    </div>
                  </CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="icon" onClick={() => handleEdit(usuario)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => handleDelete(usuario.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
          </Card>
        ))}
        {usuarios.length === 0 && (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">
              <UsersIcon className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Nenhum usuário cadastrado</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Usuarios;

