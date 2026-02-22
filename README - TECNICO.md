DOCUMENTAÇÃO DO PROJETO:

🏥 Hospital Esperança – Sistema de Atendimento (Versão Vue.js)

1️⃣ Visão Geral:

Esta versão do Sistema de Atendimento Hospitalar foi desenvolvida utilizando Vue.js 3, com o objetivo de tornar a aplicação mais organizada, reativa e escalável, mantendo a simplicidade de execução direta no navegador (sem necessidade de build ou servidor).

O sistema gerencia todo o fluxo de atendimento:

- Login
- Triagem de pacientes
- Classificação de prioridade
- Fila de espera
- Chamada automática por voz

2️⃣ Objetivos do Projeto:

Criar um sistema hospitalar moderno utilizando Vue.js, facilitando a manutenção do código e a evolução futura para aplicações maiores.

🎯 Objetivos Específicos:

- Utilizar componentização lógica via Vue
- Automatizar atualizações da interface (reatividade)
- Eliminar manipulação direta do DOM
- Manter persistência de dados local
- Demonstrar uso prático de frameworks front-end

3️⃣ Tecnologias Utilizadas

| Tecnologia     | Finalidade                   |
| -------------- | ---------------------------- |
| HTML5          | Estrutura da aplicação       |
| CSS3           | Estilização e responsividade |
| JavaScript ES6 | Lógica do sistema            |
| Vue.js 3 (CDN) | Framework reativo            |
| Web Speech API | Síntese de voz               |
| LocalStorage   | Persistência local           |
| Áudio HTML5    | Alerta sonoro                |



4️⃣ Estrutura de Arquivos

/hospital-vue
│── index.html   → Interface e diretivas Vue
│── style.css    → Estilos do sistema
│── app.js       → Lógica Vue.js

5️⃣ Arquitetura da Aplicação

- A aplicação utiliza o padrão MVVM (Model–View–ViewModel):
- Model → Dados (pacientes, mensagens, login)
- View → HTML com diretivas Vue (v-if, v-for, v-model)
- ViewModel → app.js (methods, data, reatividade)
- O Vue.js gerencia automaticamente o DOM conforme os dados são alterados.

6️⃣ Funcionalidades do Sistema

🔐 6.1 Login

- Autenticação simples
- Controle de acesso via estado (logado)
- Interface condicional com v-if

🤖 6.2 Triagem por Chat

- Comunicação interativa com o paciente
- Etapas controladas por estado (etapa)
- Mensagens armazenadas em array reativo

Fluxo:

- Nome
- Sintomas
- Nível de dor (0 a 10)

🧠 6.3 Classificação Automática

| Dor  | Prioridade | Sala | Médico       |
| ---- | ---------- | ---- | ------------ |
| 0–3  | Leve       | 10   | Dr. Fábio    |
| 4–6  | Média      | 15   | Dra. Karina  |
| 7–10 | Grave      | 20   | Dra. Fabiana |


A classificação é feita automaticamente no método enviar().

🎫 6.4 Geração de Senhas

- Formato: A001, A002, A003…
- Controle por contador persistente
- Armazenamento no LocalStorage

📋 6.5 Lista de Pacientes

- Atualização automática via reatividade Vue
- Renderização com v-for
- Destaque visual por prioridade

📺 6.6 Painel de Chamada

- Exibição em tempo real do paciente chamado
- Ideal para uso em telas grandes (TV / painel)

🔊 6.7 Chamada por Voz (Automática)

- Alerta sonoro (beep)
- Síntese de voz em português

Repetição automática:

🔁 4 chamadas

⏱ Intervalo de 10 segundos

Encerramento automático

🗑 6.8 Gerenciamento de Dados

- Exclusão total dos registros
- Confirmação de segurança
- Persistência local

7️⃣ Fluxo de Funcionamento

- Usuário realiza login
- Paciente realiza triagem
- Sistema gera senha e classifica prioridade
- Paciente entra na fila
- Atendente chama paciente
- Sistema repete chamada automaticamente
- Próximo paciente é atendido

8️⃣ Requisitos do Sistema

💻 Requisitos Funcionais

- Navegador moderno
- JavaScript habilitado
- Áudio liberado no navegador

⚙️ Requisitos Não Funcionais

- Interface responsiva
- Execução local
- Fácil manutenção
- Baixo consumo de recursos

9️⃣ Limitações Atuais

- Login sem criptografia
- Banco de dados apenas local
- Sem histórico permanente
- Não possui multiusuário real

🔟 Possíveis Evoluções Futuras

- Componentização completa (Single File Components)
- Uso de Vue CLI / Vite
- Integração com backend (Node.js, PHP, Java)
- Banco de dados MySQL/PostgreSQL
- Controle de permissões por perfil
- Dashboard analítico
- Integração com prontuário eletrônico

1️⃣ Conclusão

- A versão em Vue.js do Sistema Hospital Esperança demonstra:
- Uso eficiente de framework moderno
- Código mais limpo e organizado
- Atualização automática da interface
- Base sólida para sistemas maiores
- É um projeto ideal para aprendizado prático, portfólio profissional e expansão futura.





