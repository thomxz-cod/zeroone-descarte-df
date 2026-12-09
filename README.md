# ZeroOne - DF ♻️

### Beatriz - Deborah - Thomaz - SarahV

Aplicação web desenvolvida para facilitar a localização e o gerenciamento de pontos de descarte de resíduos eletrônicos no Distrito Federal.

O projeto busca incentivar o descarte consciente por meio de uma plataforma simples, acessível e intuitiva, permitindo consultar os materiais aceitos por cada estabelecimento e encontrar locais adequados para o descarte.

## 📌 Sobre o projeto

O ZeroOne - DF é um projeto acadêmico que utiliza tecnologias web para disponibilizar informações sobre pontos de coleta de resíduos eletrônicos.

A aplicação possui uma interface desenvolvida com HTML, CSS e JavaScript, integrada a uma API REST construída com Python e FastAPI. Os dados são armazenados em um banco SQLite.

### Funcionalidades

- Listagem dos pontos de coleta cadastrados.
- Pesquisa por materiais aceitos.
- Filtro por região administrativa.
- Cadastro de novos pontos de coleta.
- Edição de informações dos estabelecimentos.
- Exclusão de registros.
- Consulta de localização pelo Google Maps.
- Exibição de estatísticas na página inicial.
- Página informativa sobre descarte eletrônico e Green IT.
- Mascote Tux em pixel art, com movimentação e animações automáticas.

## 🛠️ Tecnologias utilizadas

| Tecnologia | Aplicação |
|---|---|
| Python | Linguagem do backend |
| FastAPI | Construção da API REST |
| SQLAlchemy | ORM e comunicação com o banco |
| SQLite | Banco de dados relacional |
| Pydantic | Validação dos dados |
| HTML5 | Estrutura das páginas |
| CSS3 | Estilização e responsividade |
| JavaScript | Funcionalidades e integração com a API |
| Tux Pet | Mascote animado em pixel art |

## 📂 Estrutura do projeto

```text
zeroone-descarte-df/
│
├── api/
│   ├── routers/
│   │   └── pontos.py
│   │
│   ├── main.py
│   ├── database.py
│   ├── models.py
│   ├── popular_banco.py
│   ├── requirements.txt
│   └── database.db
│
├── frontend/
│   ├── css/
│   │   ├── style.css
│   │   ├── pontos.css
│   │   ├── formulario.css
│   │   └── sobre.css
│   │
│   ├── js/
│   │   ├── config.js
│   │   ├── home.js
│   │   ├── listar_pontos.js
│   │   ├── cadastrar_ponto.js
│   │   └── menu.js
│   │
│   ├── tux-pet/
│   │   ├── assets/
│   │   ├── css/
│   │   │   └── pet.css
│   │   └── js/
│   │       └── pet.js
│   │
│   ├── index.html
│   ├── pontos.html
│   ├── cadastrar_ponto.html
│   └── sobre.html
│
└── README.md
```

## 🗄️ Banco de dados

O projeto utiliza SQLite por meio do SQLAlchemy.

O banco possui duas tabelas principais:

### Regioes

| Campo | Tipo | Descrição |
|---|---|---|
| id | Integer | Identificador da região |
| nome | String | Nome da região administrativa |

### Pontos_descarte

| Campo | Tipo | Descrição |
|---|---|---|
| id | Integer | Identificador do ponto |
| nome | String | Nome do estabelecimento |
| endereco | String | Endereço completo |
| regiao_id | Integer | Referência à região |
| tipos_aceitos | JSON | Lista de materiais aceitos |
| horario | String | Horário de funcionamento |
| contato | String | Informações de contato |

O relacionamento entre as tabelas é realizado por meio de `regiao_id`, que referencia a tabela `regioes`.

### Inicialização dos dados

O arquivo `popular_banco.py` contém os dados iniciais do projeto.

Durante a inicialização da API, a função `popular_banco()` verifica se o banco já possui regiões cadastradas. Caso esteja vazio, realiza a inserção das regiões e dos pontos de coleta iniciais.

## ⚙️ Como executar localmente

### 1. Pré-requisitos

Antes de iniciar, instale:

- Python 3.10 ou superior.
- Visual Studio Code.
- Extensão Live Server para o VS Code.
- Git.

### 2. Clonar o repositório

```bash
git clone https://github.com/thomxz-cod/zeroone-descarte-df.git
```

Entre na pasta:

```bash
cd zeroone-descarte-df
```

### 3. Configurar o backend

Entre na pasta da API:

```bash
cd api
```

Crie um ambiente virtual:

```bash
python -m venv venv
```

Ative o ambiente virtual.

**Windows (PowerShell):**

```powershell
.\venv\Scripts\Activate.ps1
```

**Linux:**

```bash
source venv/bin/activate
```

Instale as dependências:

```bash
python -m pip install -r requirements.txt
```

### 4. Executar a API

Ainda dentro da pasta `api`, execute:

```bash
python -m uvicorn main:app --reload
```

A API estará disponível em:

http://127.0.0.1:8000/

Documentação interativa:

http://127.0.0.1:8000/docs

Ao iniciar, o banco será criado automaticamente e receberá os dados iniciais caso esteja vazio.

### 5. Executar o frontend

Abra outra janela do VS Code.

Abra a pasta `frontend` do projeto e execute o arquivo `index.html` utilizando a extensão Live Server.

O navegador abrirá o site em um endereço local semelhante a:

```text
http://127.0.0.1:5500/
```

**Importante:** mantenha a API executando enquanto utiliza o frontend, pois as páginas dependem dela para consultar e modificar os dados.

## 🔌 Configuração da API

O arquivo `frontend/js/config.js` centraliza o endereço da API:

```javascript
const API_URL = "http://127.0.0.1:8000";
```

Os demais arquivos JavaScript utilizam essa variável para realizar as requisições HTTP.

Caso a API esteja hospedada em outro endereço, basta atualizar essa configuração.

## 📡 Rotas da API

Prefixo: `/rotas`

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/rotas/listar_pontos` | Lista os pontos de coleta |
| GET | `/rotas/listar_pontos?regiao=Taguatinga` | Filtra por região |
| GET | `/rotas/listar_pontos?material=baterias` | Filtra por material |
| GET | `/rotas/listar_regioes` | Lista as regiões |
| GET | `/rotas/{pontos_id}` | Busca um ponto específico |
| POST | `/rotas/` | Cadastra um ponto |
| PUT | `/rotas/{ponto_id}` | Atualiza um ponto |
| DELETE | `/rotas/{ponto_id}` | Exclui um ponto |

A API utiliza JSON para receber e retornar os dados.

### Exemplo de cadastro

```json
{
  "nome": "Ecoponto Central",
  "endereco": "Brasília - DF",
  "regiao_id": 1,
  "tipos_aceitos": [
    "pilhas",
    "baterias",
    "celulares"
  ],
  "horario": "Segunda a sexta, das 8h às 17h",
  "contato": "(61) 3333-3333"
}
```

## 🐧 Tux Pet

O projeto possui um mascote animado baseado no Tux, personagem símbolo do Linux.

Ele foi implementado como um módulo independente, separado dos demais arquivos do frontend.

O personagem possui animações de:

- Caminhada.
- Repouso (Idle).
- Salto.
- Backflip.
- Buttjump.
- Derrapagem.
- Agachamento.

O movimento é controlado por JavaScript utilizando `requestAnimationFrame`, com movimentação automática pela largura da janela e ações espontâneas.

O mascote não possui interação com o usuário e respeita a configuração de redução de movimento do sistema operacional.

## 🔒 Observações

- A API e o frontend precisam estar em execução simultaneamente.
- O banco SQLite é armazenado localmente.
- O CORS está liberado para desenvolvimento.
- A API atualmente não possui autenticação ou autorização para operações administrativas. Não exponha essa configuração diretamente em produção.
- Os dados iniciais são inseridos automaticamente quando o banco está vazio.

## 👨‍💻 Desenvolvimento

Projeto desenvolvido como atividade acadêmica, com foco em desenvolvimento web, integração entre frontend e backend, manipulação de banco de dados e conscientização ambiental.

**ZeroOne - DF — Tecnologia a favor da sustentabilidade.**