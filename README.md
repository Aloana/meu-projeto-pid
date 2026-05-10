# Plataforma Interativa de Descarbonização (PID) - Frontend

Este repositório contém o código-fonte da interface da **Plataforma Interativa de Descarbonização**. O projeto foi desenvolvido em React e utiliza uma arquitetura baseada em estados dinâmicos para gerir camadas cartográficas, filtros e navegação.

## 🚀 Guia de Instalação e Configuração

### Pré-requisitos
Certifica-te de que tens instalado:
- [Node.js](https://nodejs.org/) (versão 16.x ou superior)
- npm ou yarn

### Instalação
1. **Clona o repositório:**
   ```bash
   git clone [URL_DO_REPOSITORIO]
   ```
2. **Acede à pasta do projeto:**
   ```bash
   cd pid-frontend
   ```
3. **Instala as dependências:**
   ```bash
   npm install
   ```

### Execução
Para iniciar o servidor de desenvolvimento:
```bash
npm start
```
A aplicação abrirá automaticamente em `http://localhost:3000`.

---

## ⚙️ Integração com o Backend
A interface foi desenhada para ser alimentada dinamicamente. Abaixo estão as diretrizes para a equipa de Backend.

### 1. Gestão de Camadas (Layers)
O estado principal das legendas reside no objeto `layers` no arquivo `App.js`.

**Lógica de Símbolos:**
* **Sem Subcamadas:** Se o objeto da camada não contiver a chave `sublayers`, o símbolo visual (círculo ou linha) é renderizado na linha principal da legenda.
* **Com Subcamadas:** O sistema exibe o ícone de expansão (seta) e move os símbolos visuais (ícones coloridos) apenas para as subcamadas indentadas.
* **Identação:** As subcamadas possuem um recuo de `32px` e um gap vertical de `12px` configurados via CSS para garantir a hierarquia visual.

### 2. Personalização do Sidebar
Os itens da barra lateral azul e os títulos dos cards são controlados pelo objeto `sidebarConfigs`. Para mudar um nome, basta atualizar a propriedade `label` (nome na barra azul) ou `titulo` (nome no topo do card branco).

### 3. Filtros Dinâmicos (Selects)
Os campos de seleção de Estado ou Indústria no card de Indústria devem ser populados via API para refletir os dados reais do banco. Exemplo de implementação:

```javascript
<select className="pid-select-regional">
  {dadosVindosDoBackend.map(item => (
    <option key={item.id} value={item.slug}>{item.nome}</option>
  ))}
</select>
```

---

## 🎨 Design e Ativos

### Logo do Header
A logo oficial deve ser guardada na pasta `src/assets/logo-pid.png`. No arquivo `App.js`, deves importá-la corretamente:

```javascript
import logo from './assets/logo-pid.png';
// No JSX: <img src={logo} className="pid-logo-img" alt="Logo PID" />
```

### Símbolos Cartográficos
As cores e formas dos indicadores de legenda são definidas em classes no `App.css`:
* **Círculos:** `.purple-circle`, `.yellow-circle`, `.blue-circle`.
* **Linhas:** `.green-line`, `.grey-line`.

### UI e Responsividade
O CSS inclui a propriedade `flex-wrap: nowrap` nas linhas das camadas para impedir que o ícone de visibilidade (olho) quebre para a linha de baixo em resoluções menores ou quando o card estiver muito estreito, mantendo o alinhamento horizontal.

---

## 📦 Tecnologias Utilizadas
* **React.js:** Framework principal de desenvolvimento.
* **Lucide React:** Biblioteca de ícones vetoriais.
* **Montserrat:** Tipografia oficial importada via Google Fonts.