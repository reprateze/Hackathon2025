# MindTrace — Sistema de Monitoramento de Evasão EAD

Sistema desenvolvido durante o VII Hackathon UNIFENAS 2025 com o objetivo de auxiliar instituições de ensino no monitoramento e identificação de alunos com maior risco de evasão em cursos de Educação a Distância.

A solução integra dados de acesso dos alunos, classificação de risco, dashboard para acompanhamento dos indicadores e um assistente baseado em Inteligência Artificial para consultas sobre os dados.

## Sobre o projeto

A evasão de alunos em cursos EAD pode estar relacionada a diversos fatores, sendo a redução ou ausência de acessos à plataforma um importante indicador para acompanhamento.

O MindTrace foi desenvolvido para transformar esses dados em informações mais fáceis de interpretar, permitindo que instituições de ensino:

* acompanhem os alunos cadastrados;
* identifiquem alunos com diferentes níveis de risco;
* visualizem indicadores de acesso;
* acompanhem alunos que necessitam de atenção;
* consultem informações por meio de uma interface de Inteligência Artificial;
* utilizem gráficos e indicadores para auxiliar na tomada de decisão.

## Funcionalidades

### Dashboard

O sistema apresenta um dashboard para acompanhamento dos principais indicadores:

* Total de alunos;
* Quantidade de alunos em risco alto;
* Percentual de alunos em risco alto;
* Tempo médio desde o último acesso;
* Quantidade de alunos ativos;
* Distribuição dos alunos por nível de risco;
* Tendência de acessos;
* Lista de alunos e seus respectivos indicadores.

### Classificação de risco

A classificação é calculada utilizando como principal indicador o tempo desde o último acesso do aluno.

| Último acesso   | Classificação |
| --------------- | ------------- |
| Até 7 dias      | Baixo         |
| Mais de 7 dias  | Médio         |
| Mais de 14 dias | Alto          |

Quando não existe informação de último acesso, o sistema classifica o aluno como risco alto.

Caso o sistema não consiga interpretar a data recebida, o risco é definido como indeterminado.

### Visualização dos alunos

O dashboard permite visualizar os alunos e seus indicadores, incluindo:

* Nome;
* Último acesso;
* Quantidade de dias desde o último acesso;
* Nível de risco.

A tabela possui recursos de ordenação para facilitar a análise dos dados.

### Análise de risco

O sistema apresenta uma análise geral contendo:

* quantidade de alunos em risco alto;
* quantidade de alunos em risco médio;
* quantidade de alunos em risco baixo;
* resumo da situação dos alunos;
* identificação de alunos em risco alto.

Também existe uma tabela específica para alunos classificados como risco alto.

### Consultas de risco

O backend disponibiliza consultas específicas para diferentes situações:

* Alunos com risco alto;
* Alunos com risco médio ou alto;
* Alunos sem acesso recente.

### Assistente com Inteligência Artificial

O sistema possui um chat integrado ao Google Gemini.

O assistente recebe dados dos alunos classificados em risco médio ou alto e utiliza essas informações como contexto para responder perguntas relacionadas à evasão.

Exemplos de consultas:

```text
Quais alunos estão em risco alto?
Quais alunos estão há mais tempo sem acessar?
Quantos alunos estão em risco médio?
```

Caso a informação solicitada não esteja disponível nos dados fornecidos, o assistente é instruído a informar que não é possível responder.

## Arquitetura

O projeto está dividido em duas aplicações principais:

```text
Hackathon2025/
│
├── evasao_backend/
│   ├── src/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── static/
│   │   └── main.py
│   └── requirements.txt
│
└── evasao_frontend/
    ├── src/
    │   ├── components/
    │   ├── Pages/
    │   ├── hooks/
    │   └── App.tsx
    ├── public/
    ├── package.json
    └── vite.config.ts
```

## Backend

O backend foi desenvolvido utilizando Python e Flask.

Principais responsabilidades:

* comunicação com a API da UNIFENAS;
* obtenção e armazenamento temporário do token de acesso;
* consulta dos usuários da plataforma;
* cálculo do nível de risco;
* geração da análise geral;
* disponibilização dos endpoints da aplicação;
* integração com o Google Gemini;
* disponibilização do chat de Inteligência Artificial.

### Tecnologias

* Python
* Flask
* Flask-CORS
* Requests
* Google Generative AI
* SQLAlchemy
* PyMySQL
* Pydantic

### Integração com a API da UNIFENAS

O backend utiliza a API da UNIFENAS para obter informações dos usuários.

Fluxo simplificado:

```text
Frontend
   |
   v
Backend Flask
   |
   v
Autenticação na API da UNIFENAS
   |
   v
Consulta dos usuários
   |
   v
Cálculo do risco
   |
   v
Dados processados
   |
   v
Frontend
```

O backend mantém o token obtido em memória e solicita um novo token quando necessário.

### Fallback de dados

Caso a API externa não esteja disponível, o backend possui um conjunto de dados simulados para permitir a demonstração do sistema.

Isso permite que o dashboard continue funcionando mesmo quando a fonte externa de dados estiver indisponível.

## Endpoints

### Listagem de alunos

```http
GET /api/alunos
```

Retorna a lista de alunos com os dados recebidos da API e os indicadores calculados pelo sistema.

### Análise geral

```http
GET /api/analise-ia
```

Retorna a quantidade de alunos por nível de risco e um resumo da análise.

### Consulta de alunos por risco

```http
GET /api/consulta-ia?tipo=risco_alto
```

Tipos disponíveis:

```text
risco_alto
risco_medio_alto
sem_acesso_recente
```

### Chat com Gemini

```http
POST /api/chat-gemini
```

Exemplo de requisição:

```json
{
  "message": "Quais alunos estão em risco alto?"
}
```

Exemplo de resposta:

```json
{
  "response": "..."
}
```

## Frontend

O frontend foi desenvolvido utilizando React, TypeScript e Vite.

A aplicação possui:

* página inicial;
* autenticação;
* dashboard;
* página institucional;
* página de contato;
* visualização de indicadores;
* gráficos;
* tabelas;
* classificação de risco;
* chat com IA;
* layout responsivo.

### Tecnologias

* React
* TypeScript
* Vite
* Tailwind CSS
* Material UI
* Radix UI
* React Router
* ApexCharts
* Recharts
* Lucide React
* Three.js
* React Hook Form
* Zod

## Dashboard

O dashboard utiliza componentes próprios para apresentar os dados de forma visual.

Entre eles:

```text
components/
├── vision-ui/
│   ├── AccessTrendChart.tsx
│   ├── BarChart.tsx
│   ├── LineChart.tsx
│   ├── RiskDistributionChart.tsx
│   ├── RiskTable.tsx
│   └── StatCard.tsx
```

A distribuição de risco pode ser visualizada por meio de gráficos, e a seleção de um nível de risco permite visualizar os alunos relacionados à categoria.

## Autenticação

O frontend possui uma autenticação simples para controle de acesso ao dashboard.

As rotas são organizadas utilizando React Router, com proteção da rota principal da aplicação.

O sistema também possui a opção de manter o usuário autenticado utilizando `localStorage`.

## Inteligência Artificial

A integração com o Gemini ocorre no backend.

O fluxo funciona da seguinte maneira:

```text
Usuário
   |
   v
Chat do Frontend
   |
   v
POST /api/chat-gemini
   |
   v
Backend Flask
   |
   v
Consulta dos alunos
   |
   v
Classificação de risco
   |
   v
Preparação do contexto
   |
   v
Google Gemini
   |
   v
Resposta
   |
   v
Frontend
```

A IA recebe como contexto a análise geral e os alunos classificados como risco médio ou alto.

A chave da API do Gemini deve ser configurada por meio da variável de ambiente:

```bash
GEMINI_API_KEY
```

## Como executar

### Backend

Entre na pasta:

```bash
cd evasao_backend
```

Crie um ambiente virtual:

```bash
python -m venv venv
```

Ative o ambiente virtual.

Linux/macOS:

```bash
source venv/bin/activate
```

Windows:

```bash
venv\Scripts\activate
```

Instale as dependências:

```bash
pip install -r requirements.txt
```

Configure a variável do Gemini:

```bash
export GEMINI_API_KEY="sua-chave"
```

Execute o backend:

```bash
python src/main.py
```

O backend será iniciado na porta:

```text
http://localhost:5001
```

### Frontend

Entre na pasta:

```bash
cd evasao_frontend
```

Instale as dependências:

```bash
npm install
```

Execute o projeto:

```bash
npm run dev
```

O Vite iniciará o frontend em uma porta disponível, normalmente:

```text
http://localhost:5173
```

## Variáveis de ambiente

O projeto utiliza a seguinte variável para a integração com o Gemini:

```text
GEMINI_API_KEY
```

Exemplo:

```bash
GEMINI_API_KEY=sua-chave
```

Não versione chaves de API ou outras credenciais no repositório.

## Objetivo do projeto

O projeto foi desenvolvido durante o VII Hackathon UNIFENAS 2025 com foco na utilização de tecnologia e Inteligência Artificial para apoiar o acompanhamento de alunos EAD.

A proposta é transformar dados de acesso em indicadores que possam ajudar instituições de ensino a identificar situações que merecem atenção e agir de forma preventiva.

## Contexto acadêmico

Projeto desenvolvido para o:

**VII Hackathon UNIFENAS — 2025**

O projeto envolveu desenvolvimento de backend, frontend, integração com APIs externas, visualização de dados e utilização de Inteligência Artificial.

## Melhorias futuras

Algumas evoluções possíveis para o projeto:

* implementação de autenticação integrada a um sistema real de usuários;
* armazenamento histórico dos acessos;
* evolução do modelo de classificação de risco;
* inclusão de mais indicadores para cálculo do risco;
* filtros por curso, período e nível de risco;
* notificações para alunos em risco;
* melhoria da configuração de CORS;
* testes automatizados de API e frontend;
* utilização de variáveis de ambiente para todas as configurações sensíveis;
* implantação em ambiente de produção.

## Equipe

Projeto desenvolvido durante o VII Hackathon UNIFENAS 2025.

## Licença

Este projeto foi desenvolvido para fins acadêmicos durante o Hackathon UNIFENAS 2025.
