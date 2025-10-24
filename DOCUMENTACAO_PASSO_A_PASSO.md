# Documentação da Plataforma Mais Capinhas - Portal de Vendas

## 1. Visão Geral e Perfis de Acesso

A plataforma "Mais Capinhas - Portal de Vendas" foi desenvolvida para ser um hub central de gestão de performance e comunicação, com controle total sobre o conteúdo e as metas. A arquitetura de perfis garante que cada usuário veja apenas as informações e ferramentas relevantes para sua função:

| Perfil | Acesso Principal | Funcionalidades Exclusivas |
| :--- | :--- | :--- |
| **Vendedor** | Dashboard Individual de Metas | Visualização de Metas Individuais, Média Diária Necessária, Campanhas Ativas, Treinamentos, Solicitações de Vendas. |
| **Gerente Geral** | Dashboard Gerencial Consolidado | Gerenciamento de Usuários, Configuração de Metas Individuais e por Loja, Gerenciamento de Treinamentos, Gerenciamento de Solicitações (Vendas e Gerenciais). |
| **Administrativo** | Dashboard Gerencial Consolidado | Gerenciamento de Usuários, Configuração de Metas Individuais e por Loja, Gerenciamento de Treinamentos, Gerenciamento de Solicitações (Vendas e Gerenciais). |

---

## 2. Passo a Passo para Alimentar a Plataforma

O controle total sobre o que é publicado e as metas é realizado através do perfil **Gerente Geral** ou **Administrativo**, na seção **Configurações** e **Gerenciar Usuários**.

### 2.1. Gerenciamento de Usuários (Adicionar/Editar Perfis)

Para incluir um novo colaborador ou alterar o perfil de um existente:

1.  Acesse o menu **Gerenciar Usuários**.
2.  Clique no botão **+ Novo Usuário** no canto superior direito.
3.  Preencha as informações do colaborador (Nome, E-mail, Senha Provisória, Loja).
4.  **Defina o Perfil de Acesso:**
    *   Selecione **Vendedor** para um colaborador de loja.
    *   Selecione **Gerente Geral** ou **Administrativo** para um gestor com acesso total.
5.  Clique em **Salvar**.

### 2.2. Configuração de Metas Individuais e por Loja

Todas as metas e o progresso de vendas são alimentados manualmente pelos perfis Gerente/Administrativo na seção **Configurações**.

#### A. Metas Individuais (Vendedor)

1.  Acesse o menu **Configurações**.
2.  Certifique-se de que a aba **Metas Individuais** esteja selecionada.
3.  Localize o vendedor desejado na lista.
4.  **Meta Total (R$):** Insira a meta de vendas individual para o mês.
5.  **Vendido Acumulado (R$):** Insira o valor de vendas acumulado até o momento.
6.  O percentual de alcance e a média diária necessária serão calculados e exibidos automaticamente no Dashboard do Vendedor.
7.  Clique em **Salvar Metas Individuais**.

#### B. Metas por Loja

1.  Acesse o menu **Configurações**.
2.  Clique na aba **Metas por Loja**.
3.  Localize a loja desejada na lista (ex: Loja Centro, Loja Shopping, Loja Norte).
4.  **Meta Total (R$):** Insira a meta de vendas total para a loja no mês.
5.  **Vendido Acumulado (R$):** Insira o valor de vendas acumulado da loja até o momento.
6.  O percentual de alcance da loja será atualizado no Dashboard Gerencial.
7.  Clique em **Salvar Metas por Loja**.

### 2.3. Gerenciamento de Treinamentos e Campanhas

Para atualizar os materiais de Treinamento e as Campanhas Ativas:

1.  Acesse o menu **Treinamentos** ou **Campanhas** (a seção Campanhas é gerenciada de forma similar à Treinamentos).
2.  Clique no botão **+ Novo Treinamento** (ou **+ Nova Campanha**).
3.  **Título e Descrição:** Insira o nome e uma breve descrição do material.
4.  **Capa/Imagem:** Faça o upload de uma imagem de capa atrativa.
5.  **Link/Arquivo:** Insira o link para o material (ex: vídeo no YouTube, PDF no Google Drive) ou faça o upload do arquivo.
6.  Clique em **Salvar**.
7.  Para remover ou atualizar um item, utilize os botões **Editar** ou **Deletar** no card do material.

### 2.4. Gerenciamento de Solicitações

A plataforma permite gerenciar dois tipos de solicitações:

1.  Acesse o menu **Solicitações**.
2.  Selecione a aba **Solicitações de Vendedores** ou **Solicitações Gerenciais**.
3.  Clique em **+ Nova Solicitação**.
4.  Preencha o formulário com o tipo de solicitação (ex: "Solicitar Material Promocional" para Vendedores, "Acesso a Relatórios" para Gerentes).
5.  Clique em **Salvar**.

---

## 3. Link de Acesso à Plataforma

A plataforma está implantada e acessível através do seguinte link:

[**Acessar Portal de Vendas Mais Capinhas**](https://8080-iibm15y8u4n97k0i30t73-dc5d1399.manus.computer)

### Contas de Demonstração

Para testar os diferentes perfis, utilize as seguintes credenciais:

| Perfil | E-mail | Senha |
| :--- | :--- | :--- |
| **Vendedor** | `vendedor@maiscapinhas.com` | `123456` |
| **Gerente Geral** | `gerente@maiscapinhas.com` | `123456` |
| **Administrativo** | `admin@maiscapinhas.com` | `123456` |

**Observação:** O sistema é um protótipo funcional. Em um ambiente de produção real, as credenciais seriam gerenciadas por um banco de dados seguro (como Supabase ou Firebase) e a implantação seria feita em um domínio próprio (ex: `portal.maiscapinhas.com`).
