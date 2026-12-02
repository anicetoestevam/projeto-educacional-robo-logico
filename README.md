
# Robô Lógico — Letramento Computacional para Crianças

Artefato digital lúdico e **100% offline** (em HTML, CSS e JavaScript) voltado ao desenvolvimento do pensamento computacional e do letramento computacional nos anos iniciais do Ensino Fundamental (crianças de 8 a 9 anos, como o 3º ano), alinhado à **BNCC** e à **Lei nº 14.533/2023**. Ao longo de **9 seções estruturadas**, este projeto integra os fundamentos de **Interação Humano-Computador (IHC)** com as práticas de **Engenharia de Software**, guiando o leitor desde a pesquisa de domínio e análise de usuários até a avaliação do protótipo e a gestão ágil do desenvolvimento.


> **Contexto acadêmico:** Pesquisa desenvolvida no âmbito das disciplinas de Interação Humano-Computador (IHC) e Engenharia de Software — Departamento de Computação, Universidade Federal Rural do Semi-Árido (UFERSA-RN), por **Aniceto Estevam de O. Neto**.

---

## 🛠️ Como o projeto foi conduzido?

O desenvolvimento não se limitou apenas à codificação do HTML. O projeto foi tratado como um produto de software real, utilizando uma abordagem híbrida e iterativa:

*   **IHC (Design Centrado no Usuário):** Foco total no contexto de uso (escolas públicas com internet instável). Utilizamos Personas, Cenários, Análise Hierárquica de Tarefas (HTA) e planejamento de testes de usabilidade (*Thinking Aloud*).
*   **Engenharia de Software (Scrum + XP):** O planejamento da construção do artefato foi gerido com Sprints, Product Backlog, Cerimônias Ágeis, TDD (Test-Driven Development) e uma Definição de Pronto (DoD) rigorosa.
*   **Avaliação e Qualidade:** Planejamento de testes empíricos e heurísticos para validar a usabilidade, acessibilidade e comunicabilidade da interface antes e durante a implementação.

---

## Links do Projeto

| Recurso | Link |
| :--- | :--- |
| **Protótipo Interativo (Figma)** | [Robô Lógico — Protótipo](https://www.figma.com/proto/Oq2LfsG38M9JxEfdTfZ7wO/Rob%C3%B4-L%C3%B3gico?node-id=10-3&code-node-id=10-3&t=As41ZYu6EWFuzQyJ-1&scaling=contain&content-scaling=responsive&page-id=0%3A1&starting-point-node-id=10%3A3) |
| **Gestão e Rastreabilidade (Trello)** | [Robô Lógico — Projeto IHC](https://trello.com/b/tYutHWLd/robo-logico-projeto-ihc) |
| **Documento Acadêmico Completo (PDF)** | [`IHC-Engenharia-Software/Interação Humano-Computador e Engenharia de Software.pdf`](./IHC-Engenharia-Software/) |

---

## Estrutura do Repositório

```text
projeto-educacional-robo-logico/
├── README.md                             
├── IHC-Engenharia-Software/                                
│   ├── jogo.html  │   
│   ├── index.html
│   ├── style.css
│   ├── script.js        
│   ├── Interação Humano-Computador e Engenharia de Software.pdf

```
---

## Contexto e Motivação

Apesar da obrigatoriedade do pensamento computacional na educação básica e de as crianças apresentarem familiaridade com o consumo de conteúdos digitais, as escolas públicas brasileiras enfrentam desafios estruturais relevantes.

* Conectividade instável ou restrita a áreas administrativas, com poucos dispositivos compartilhados por turma
* Ferramentas populares que exigem login individual, dependem de conexão com a internet, apresentam sobrecarga visual ou possuem menus em inglês
* Ausência de tutoriais pedagógicos e de affordances adequadas ao desenvolvimento motor e cognitivo de crianças em fase de alfabetização.

O **Robô Lógico** propõe uma solução minimalista e acessível em HTML offline (protocolo `file://`), em português, sem anúncios ou links externos, com interface dividida entre **01 Observe o mapa** e **02 Monte o algoritmo**.

---

## Público-Alvo e Personas

As personas e perfis de usuários do projeto abrangem o público infantil, os docentes e os pais ou responsáveis.

| Papel / Persona | Perfil e Contexto | Motivações Principais | Principais Dores / Frustrações |
| :--- | :--- | :--- | :--- |
| **Primário — João (8 anos)** | Estudante do 3º ano de escola pública; prefere toque a mouse ou teclado; usa tablet na escola (com internet instável) e o celular dos pais em casa | Divertir-se, passar de fase e não se sentir mal ao errar | Quedas de conexão, perda de progresso, textos longos, falsas affordances e anúncios enganosos |
| **Secundário — Mariana (34 anos)** | Professora do 3º ano (Pedagogia e Psicopedagogia), sem formação em programação; 35 alunos e apenas 5 tablets em aulas de 50 minutos | Cumprir a BNCC, manter a turma engajada e não perder tempo com configurações | Login ou senha individuais para crianças pequenas, falhas sem internet e ausência de orientações pedagógicas |
| **Terciário — Carlos (42 anos)** | Pai, técnico em manutenção; permite uso do celular no fim de semana por até 1 hora, com supervisão em casa | Ver o filho aprender de forma ativa e manter controle sobre o que é acessado | Jogos cheios de anúncios ou links externos e dificuldade de encontrar atividades educativas seguras |

---

## Princípios de IHC e Qualidade de Uso

O design e a engenharia do artefato apoiam-se em fundamentos de Interação Humano-Computador.

* **Lei de Fitts:** Botões de direção e de ação (**EXECUTAR**, **LIMPAR**) com áreas de toque ou clique amplas (mínimo de `44×44 px`) para apoiar a coordenação motora fina
* **Lei de Hick-Hyman, Gestalt e Flat Design:** Redução do número de escolhas, agrupamento visual claro, ícones distintos com legenda (Robô, Árvore, Escola) e estética minimalista sem poluição gráfica
* **Usabilidade, Acessibilidade e Comunicabilidade:** Feedback inline no rodapé (sucesso em verde, erro ou alerta em vermelho) sem `alert()` ou pop-ups bloqueantes, preservando a continuidade da tarefa e a resiliência diante do erro
* **Teoria da Atividade, UCD e Design Thinking:** O artefato atua como mediador entre o aluno e a lógica computacional, construído de forma iterativa com empatia, colaboração e testes com usuários.

---

## Como Executar e Fluxo de Interação

1. Obtenha o arquivo `index.html` (e eventuais recursos locais associados) no dispositivo desejado (computador, tablet ou smartphone)
2. Abra o `index.html` diretamente no navegador (protocolo `file://`) — **não é necessária conexão com a internet, servidor local nem criação de conta**
3. Observe o grid **5×5** em **01 Observe o mapa** (posição inicial do robô, obstáculo como a árvore e destino na escola)
4. Em **02 Monte o algoritmo**, adicione comandos clicando ou tocando nos botões (**CIMA**, **BAIXO**, **ESQUERDA**, **DIREITA**) ou utilizando as setas do teclado (`keydown`), acompanhando o contador de passos (ex.: `0/15` ou `8/15`)
5. Clique em **EXECUTAR** para simular o trajeto no mapa, recebendo feedback inline de sucesso (ex.: *"Parabéns! O robô chegou à escola!"*) ou de erro/colisão (ex.: *"Ops! O robô bateu na parede. Tente de novo!"*) sem interromper o fluxo
6. Clique em **LIMPAR** para apagar a sequência e tentar novamente.

---

## Casos de Uso

Os principais fluxos funcionais do sistema estão descritos nos três casos de uso a seguir.

* **CU-01 — Resolver desafio de lógica (Ator: Aluno):** Observar o mapa 5×5, montar a sequência de comandos, executar a simulação, interpretar o feedback inline de sucesso ou colisão e utilizar **LIMPAR** para refazer
* **CU-02 — Preparar e mediar atividade offline (Ator: Professora; Secundário: Alunos):** Abrir o HTML localmente ou projetar na sala, explicar os elementos visuais, organizar grupos em dispositivos compartilhados, mediar dúvidas (incluindo dicas integradas como usar as setas do teclado) e promover roda de conversa
* **CU-03 — Acompanhamento e controle parental (Ator: Pai/Responsável; Secundário: Filho):** Abrir o arquivo HTML enviado pela escola no dispositivo doméstico, supervisionar o tempo e a interação em ambiente livre de anúncios ou links externos, incentivar diante dos erros e encerrar a aba com segurança.

---

## Modelo de Entidades (Domínio)

A modelagem de dados em diagrama de classes UML organiza o domínio de forma coerente com a interface da Seção 7.2 e com a operação 100% offline.

### Entidades

| Entidade | Atributos | Observação |
| :--- | :--- | :--- |
| `Usuario` | `id`, `nome`, `perfil` (`PerfilUsuario`) | Sem `email`: o jogo é 100% offline e sem login (HU-04) |
| `Atividade` | `id`, `titulo`, `descricao`, `nivelDificuldade`, `objetivo`, `competenciaBNCC`, `mapa` | Referencia a entidade `Mapa` |
| `Mapa` | `id`, `linhas` (5), `colunas` (5), `posicaoInicialRobo`, `posicaoEscola`, `posicoesObstaculos` | Grid 5×5 do desafio |
| `SequenciaLogica` | `id`, `status` (`StatusSequencia`), `comandos` (lista ordenada de `Comando`) | Resolve uma `Atividade` |
| `Comando` | `id`, `tipo` (`TipoComando`), `icone` | Corresponde a um botão da tela |
| `Feedback` | `id`, `tipo` (`TipoFeedback`), `mensagem`, `icone` | Exibido inline no rodapé |
| `Progresso` | `id`, `usuario`, `atividade`, `concluida`, `tentativas`, `tempoTotal` | Persistido via `localStorage` do navegador (sem servidor) |

### Enumerações

| Enumeração | Valores |
| :--- | :--- |
| `PerfilUsuario` | `ALUNO`, `PROFESSOR`, `PAI` |
| `NivelDificuldade` | `FACIL`, `MEDIO`, `DIFICIL` |
| `TipoComando` | `CIMA`, `BAIXO`, `ESQUERDA`, `DIREITA` |
| `StatusSequencia` | `EM_ANDAMENTO`, `SUCESSO`, `ERRO` |
| `TipoFeedback` | `SUCESSO`, `ERRO`, `DICA`, `INCENTIVO`|

> **Nota de coerência:** `TipoComando` reflete os quatro botões direcionais exibidos na tela (movimento absoluto no grid 5×5), sem orientação do robô nem primitivas de repetição, reduzindo a carga cognitiva infantil (Lei de Hick-Hyman).

---

## Comparativo com Soluções Existentes

A análise de ferramentas relacionadas evidencia lacunas no atendimento simultâneo ao contexto offline, em português e adaptado à faixa etária inicial.

| Ferramenta | Pontos Fortes | Limitações no Contexto |
| :--- | :--- | :--- |
| **Scratch** e **Code.org** | Blocos visuais / cursos gamificados | Dependem de internet ou contas; alta densidade visual ou baixa liberdade criativa |
| **Lightbot** e **CS Unplugged** | Foco em lógica / conceitos computacionais | Lightbot tem barreira de idioma para não leitores; CS Unplugged é desplugado (não digital) |
| **Minecraft: Education Edition** e **Kodu Game Lab** | Elevada imersão / criação 3D clara | Impõem maior exigência motora e carga cognitiva para crianças de 6 a 9 anos |
| **Teach Kids Games** e **Educational Games** | Alfabetização digital e coordenação básica (3–6 anos) | Não aprofundam lógica ou pensamento computacional|

---

## Gestão Ágil: Scrum, XP, Backlog e Sprints

O projeto combina **Scrum** e **Extreme Programming (XP)** com acompanhamento visual no **Trello** (*Visão do projeto*, *Product Backlog*, *Sprint 1*, *Sprint 2* e *Qualidade*), contando com **Product Owner** (professor da disciplina de IHC), **Scrum Master** (discente) e **Developers** (equipe), além das cerimônias *Sprint Planning*, *Daily Scrum* (15 min diários), *Sprint Review* e *Sprint Retrospective*.

### Product Backlog (Estrutura dos 3Cs)

| ID | História de Usuário (Cartão + Conversa) | Critérios de Aceitação (Confirmação) | Persona | Prioridade |
| :--- | :--- | :--- | :--- | :--- |
| **HU-01** | Como João, quero ver um mapa colorido com o robô, a árvore e a escola, para entender o objetivo sem ler textos longos (grid 5×5 com ícones distintos e legenda) | 1. Grid 5×5 renderizado corretamente.<br>2. Robô, árvore e escola visualmente distintos com legenda | João | Alta |
| **HU-02** | Como João, quero clicar em botões grandes de setas ou usar o teclado, para montar a sequência, pois tenho dificuldade com coordenação motora fina (clique, toque e `keydown`) | 1. Área de clique dos botões `≥ 44×44 px`.<br>2. Contador de comandos (ex.: `1/15`) atualiza em tempo real | João | Alta |
| **HU-03** | Como João, quero receber uma mensagem visual de "acertei" ou "tente de novo" na própria tela, para não me sentir punido quando errar (feedback inline no rodapé, sem `alert()` ou pop-ups) | 1. Ao errar, exibe mensagem vermelha inline no rodapé (*"Ops! O robô bateu na parede. Tente de novo!"*).<br>2. Sem interrupção do fluxo da página | João | Alta |
| **HU-04** | Como Mariana, quero abrir o arquivo HTML direto no navegador sem login nem internet, para não perder tempo de aula com configurações (execução local via `file://`) | 1. O arquivo abre e funciona integralmente sem conexão com a internet.<br>2. Não há requisições a servidores externos | Mariana | Alta |

### Sprints (1 semana cada)

* **Sprint 1 — Estrutura básica jogável offline (22h estimadas):** Criar `index.html` com grid 5×5 (4h); estilizar com CSS Flat Design, cores semânticas e Lei de Fitts (6h); implementar lógica JS dos 4 botões e contador (5h); implementar feedback inline de sucesso/erro no rodapé (3h); garantir abertura local (`file://`) em 2 navegadores (4h)
* **Sprint 2 — Acessibilidade e validação (15h estimadas):** Implementar suporte a eventos de teclado `keydown` nas setas (3h); auditar código para remover links externos/rede (2h); adicionar legenda visual com ícones e contador de comandos (3h); realizar teste de usabilidade com 1 criança via *Thinking Aloud* e coleta de dados (4h); refatorar CSS/JS com base no feedback (3h).

### Práticas de XP e Definição de Pronto (DoD)

* **Práticas XP:** *Test-Driven Development* (TDD), Programação em Pares (*pair programming* e *pair review*), Refatoração Contínua (ex.: consistência CSS Flat Design), Integração Contínua a cada *commit* e Padrões de Código em português (`robô`, `sequenciaComandos`, `exibirFeedback`)
* **Definition of Done (DoD):** Critérios de aceitação atendidos; 100% offline via `file://`; feedback inline sem pop-ups; HTML válido (W3C); botões `≥ 44×44 px`; testes passando; revisão em dupla; integração ao repositório principal; aprovação da PO na *Sprint Review*; teste com criança a partir da 2ª sprint.

---

## Planejamento de Avaliação com Usuários

O plano de avaliação foca o **Caso de Uso 1** (resolver desafio de lógica) sob usabilidade, acessibilidade e comunicabilidade, combinando investigação (*Thinking Aloud* e observação guiada com vídeo) e inspeção (avaliação heurística).

* **Participantes e ambiente:** Crianças de 8 a 9 anos (3º ano de escola pública; amostra de 5 crianças conforme Nielsen, 1994) e 2 professores, em sessões individuais de 20 a 30 minutos em ambiente adequado, com TCLE dos responsáveis e Termo de Assentimento infantil
* **Dados e critérios de sucesso:** Triangulação de dados quantitativos (tempo, erros, uso de `LIMPAR`, sucesso na 1ª tentativa), qualitativos (*Thinking Aloud*, reações), objetivos (vídeo, logs) e subjetivos (questionário visual). Meta de referência: `≥ 80%` de conclusão sem ajuda externa; tempo médio entre 5 e 10 minutos por desafio; compreensão autônoma do feedback inline; engajamento positivo.

---

## Referências Principais

* BRASIL. **Base Nacional Comum Curricular (BNCC)** e **Complemento de Computação da BNCC**; **Resolução CNE/CEB nº 1/2022**; **Lei nº 14.533/2023** (Política Nacional de Educação Digital)
* CETIC.BR. **TIC Kids Online Brasil 2025** e **TIC Educação 2025**
* BARBOSA, S. D. J.; SILVA, B. S. **Interação Humano-Computador**. Rio de Janeiro: Elsevier, 2010
* BECK, K. **Extreme Programming Explained: Embrace Change**. Reading: Addison-Wesley, 2000
* CARD, S. K.; MORAN, T. P.; NEWELL, A. **The Psychology of Human-Computer Interaction**. Hillsdale: Lawrence Erlbaum Associates, 1983
* COOPER, A. **The inmates are running the asylum: why high tech products drive us crazy and how to restore the sanity**. Indianapolis: Sams Publishing, 1999
* DEY, A. K. Understanding and using context. **Personal and Ubiquitous Computing**, v. 5, n. 1, p. 4-7, 2001
* GOULD, J. D.; LEWIS, C. Designing for usability: key principles and what designers think. **Communications of the ACM**, v. 28, n. 3, p. 300-311, 1985
* MELO, A.; ABELHEIRA, R. **Design thinking & thinking design: metodologia, ferramentas e uma reflexão sobre o tema**. São Paulo: Novatec, 2015
* NIELSEN, J. **Usability engineering**. San Diego: Academic Press, 1993
* NIELSEN, J. Estimating the number of subjects needed for a thinking aloud test. **International Journal of Human-Computer Studies**, v. 41, n. 3, p. 385-397, 1994
* NORMAN, D. A. Cognitive engineering. In: NORMAN, D. A.; DRAPER, S. W. (ed.). **User centered system design**. Hillsdale: Lawrence Erlbaum Associates, 1986. p. 31-61
* PAPERT, S. **Mindstorms: children, computers, and powerful ideas**. New York: Basic Books, 1980
* PREECE, J.; ROGERS, Y.; SHARP, H. **Design de interação: além da interação homem-computador**. 3. ed. Porto Alegre: Bookman, 2013
* SCHWABER, K.; SUTHERLAND, J. **The Scrum Guide: The Definitive Guide to Scrum**. Scrum.org, 2020
* SOUZA, C. S. **A engenharia semiótica: linguagem em interfaces humano-computador**. Rio de Janeiro: Elsevier, 2005
* VYGOTSKY, L. S. **Mind in society: the development of higher psychological processes**. Cambridge: Harvard University Press, 1978[cite: 6, 7]

---

## Licença

Projeto de natureza **acadêmica**, desenvolvido para fins educacionais e de pesquisa no âmbito da UFERSA. O código é livre para estudo e adaptação, desde que mantida a atribuição de autoria.
