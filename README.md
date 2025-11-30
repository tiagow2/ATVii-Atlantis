# Sistema Atlantis - ATVII

Sistema de gestão para clubes, hotéis e resorts desenvolvido em TypeScript com padrões de projeto Singleton e Strategy.

## Requisitos

- **Node.js**: versão 18.0.0 ou superior
- **npm**: versão 8.0.0 ou superior

Para verificar as versões instaladas:
```powershell
node --version
npm --version
```

## Instalação

1. Clone ou baixe o projeto
2. Navegue até o diretório do projeto
3. Instale as dependências:

```powershell
npm install
```

## Executando o Sistema

O projeto possui código TypeScript (em `src/ts`) e código JavaScript já compilado (em `src/js`).

### Opção 1: Executar JavaScript compilado (recomendado)

```powershell
node src/js/app/app.js
```

### Opção 2: Compilar TypeScript e executar

```powershell
npx tsc
node src/js/app/app.js
```

## Funcionalidades Implementadas

O sistema implementa todas as funcionalidades obrigatórias para o MVP:

### 1. CRUD de Clientes
- **Cadastrar Cliente Titular**: Cadastro completo com endereço e documentos (CPF, RG ou Passaporte)
- **Cadastrar Cliente Dependente**: Cadastro de dependente vinculado a um titular, herdando endereço e telefones
- **Editar Cliente**: Alteração de nome, adição/remoção de telefones
- **Excluir Cliente**: Remoção de cliente (titular remove também seus dependentes)

### 2. Listagens Específicas
- **Listagem de Clientes Titulares**: Exibe todos os titulares cadastrados
- **Listagem de Dependentes por Titular**: Seleciona um titular e exibe seus dependentes
- **Listagem de Titular por Dependente**: Seleciona um dependente e exibe seu titular

## Roteiro de Testes Completo

### Cenário 1: Cadastro de Cliente Titular Completo

**Passos**:
1. Execute o sistema
2. Digite `1` (Cadastrar cliente)
3. Digite `1` (Titular)
4. Preencha os dados:
   - Nome: `Carlos Silva`
   - Nome social: `Carlos`
   - Data de nascimento: `15/03/1985`
   - Rua: `Rua das Flores`
   - Bairro: `Centro`
   - Cidade: `São Paulo`
   - Estado: `SP`
   - País: `Brasil`
   - Código postal: `01310-100`
5. Escolha tipo de documento `1` (CPF)
6. Digite número: `12345678901`
7. Data de expedição: `01/01/2010`
8. Digite `0` para finalizar cadastro de documentos

**Resultado Esperado**: Mensagem "Finalizando o cadastro do cliente..."

---

### Cenário 2: Cadastro de Segundo Titular

**Passos**:
1. No menu principal, digite `1`
2. Digite `1` (Titular)
3. Preencha:
   - Nome: `Ana Santos`
   - Nome social: `Ana`
   - Data de nascimento: `20/07/1990`
   - Rua: `Av. Paulista`
   - Bairro: `Bela Vista`
   - Cidade: `São Paulo`
   - Estado: `SP`
   - País: `Brasil`
   - Código postal: `01311-000`
4. Escolha documento `2` (RG)
5. Número: `123456789`
6. Data expedição: `15/05/2015`
7. Digite `0`

**Resultado Esperado**: Cliente cadastrado com sucesso.

---

### Cenário 3: Cadastro de Dependente

**Passos**:
1. No menu principal, digite `1`
2. Digite `2` (Dependente)
3. Escolha índice do titular (ex: `0` para Carlos Silva)
4. Preencha:
   - Nome: `Julia Silva`
   - Nome social: `Julia`
   - Data de nascimento: `10/12/2010`

**Resultado Esperado**: Mensagem confirmando cadastro do dependente com nome do titular.

---

### Cenário 4: Listagem de Titulares

**Passos**:
1. No menu principal, digite `3`
2. Digite `1` (Todos os titulares)

**Resultado Esperado**: 
- Exibe Carlos Silva
- Exibe Ana Santos
- NÃO exibe Julia Silva (dependente)

---

### Cenário 5: Listagem de Dependentes de um Titular

**Passos**:
1. No menu principal, digite `3`
2. Digite `2` (Dependentes de um titular)
3. Escolha o índice de Carlos Silva (ex: `0`)

**Resultado Esperado**: 
- Exibe "Dependentes de Carlos Silva:"
- Lista Julia Silva com todos os dados

---

### Cenário 6: Listagem de Titular de um Dependente

**Passos**:
1. No menu principal, digite `3`
2. Digite `3` (Titular de um dependente)
3. Escolha o índice de Julia Silva (ex: `0`)

**Resultado Esperado**: 
- Exibe "Titular do dependente selecionado:"
- Mostra dados de Carlos Silva

---

### Cenário 7: Edição de Cliente - Alterar Nome

**Passos**:
1. No menu principal, digite `2` (Editar cliente)
2. Escolha um cliente (ex: `0` para Carlos)
3. Digite `1` (Alterar nome)
4. Digite novo nome: `Carlos Alberto Silva`

**Resultado Esperado**: Mensagem "Nome atualizado."

---

### Cenário 8: Edição de Cliente - Adicionar Telefone

**Passos**:
1. Digite `2` (Editar cliente)
2. Escolha um cliente
3. Digite `2` (Adicionar telefone)
4. DDD: `11`
5. Número: `987654321`

**Resultado Esperado**: Mensagem "Telefone adicionado."

---

### Cenário 9: Edição de Cliente - Remover Telefone

**Passos**:
1. Digite `2` (Editar cliente)
2. Escolha cliente que tem telefone
3. Digite `3` (Remover telefone)
4. Escolha índice do telefone (ex: `0`)

**Resultado Esperado**: Mensagem "Remoção tentativa executada."

---

### Cenário 10: Exclusão de Dependente

**Passos**:
1. Primeiro, cadastre outro dependente para Carlos Silva
2. No menu principal, digite `4` (Excluir cliente)
3. Escolha o índice de um dependente
4. Confirme a exclusão

**Resultado Esperado**: 
- Mensagem "Dependente removido."
- Titular permanece no sistema
- Outros dependentes do titular permanecem

---

### Cenário 11: Exclusão de Titular

**Passos**:
1. No menu principal, digite `4`
2. Escolha índice de um titular que tem dependentes
3. Confirme

**Resultado Esperado**: 
- Mensagem indicando quantos dependentes foram removidos
- Titular e todos dependentes removidos do sistema

---

### Cenário 12: Validações - Sem Clientes

**Passos**:
1. Exclua todos os clientes
2. Tente listar clientes (opção 3)
3. Tente editar (opção 2)
4. Tente excluir (opção 4)

**Resultado Esperado**: Mensagens apropriadas informando ausência de clientes.

---

### Cenário 13: Validações - Índice Inválido

**Passos**:
1. Com clientes cadastrados, tente editar
2. Digite um índice que não existe (ex: `999`)

**Resultado Esperado**: Mensagem "Índice inválido"

---

### Cenário 14: Cadastro de Dependente sem Titular

**Passos**:
1. Certifique-se de não ter titulares
2. Tente cadastrar dependente (opção 1 > 2)

**Resultado Esperado**: Mensagem pedindo para cadastrar titular primeiro.

---

### Cenário 15: Tipos de Documentos

**Passos**:
1. Cadastre titular com CPF
2. Cadastre titular com RG
3. Cadastre titular com Passaporte

**Resultado Esperado**: Todos os documentos são aceitos e armazenados.

---

## Checklist de Validação

- [ ] CRUD Cliente Titular funciona
- [ ] CRUD Cliente Dependente funciona
- [ ] Listagem de Titulares funciona
- [ ] Listagem de Dependentes por Titular funciona
- [ ] Listagem de Titular por Dependente funciona
- [ ] Edição de clientes funciona
- [ ] Exclusão de titular remove dependentes
- [ ] Exclusão de dependente mantém titular
- [ ] Dependente herda endereço e telefones do titular
- [ ] Validações de entrada funcionam
- [ ] Sistema não quebra com entradas inválidas
- [ ] Opção 0 (Sair) encerra o sistema corretamente

## Estrutura do Projeto

```
src/
  ts/           - Código-fonte TypeScript
    app/        - Ponto de entrada da aplicação
    dominio/    - Armazém de dados (Singleton)
    modelos/    - Modelos de domínio (Cliente, Documento, Endereço, Telefone)
    processos/  - Lógica de processos (Strategy com classe abstrata)
    menus/      - Menus do sistema (Strategy com interface)
    interfaces/ - Definições de interfaces
    impressores/- Formatação de saída de dados
    io/         - Entrada de dados do usuário
  js/           - Código JavaScript compilado
```

## Padrões de Projeto Implementados

### Singleton
- Classe `Armazem`: garante única instância para armazenamento de dados em memória

### Strategy
- Interface `Menu`: define diferentes menus do sistema
- Classe abstrata `Processo`: define diferentes processos/comportamentos do sistema
- Interface `Impressor`: define diferentes formatos de impressão de dados

## Observações

- Os dados são armazenados em memória durante a execução (padrão Singleton)
- Ao encerrar o sistema (opção 0), todos os dados são perdidos
- O sistema utiliza entrada via console com a biblioteca `prompt-sync`
- Formato de data: dd/mm/aaaa
