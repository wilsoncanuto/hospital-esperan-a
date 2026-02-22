const { createApp } = Vue;

createApp({
  data() {
    return {
      logado: false,
      login: { user: '', pass: '' },
      entrada: '',
      mensagens: [
        { texto: 'Olá, informe o nome do paciente.', tipo: 'bot' }
      ],
      pacientes: [],
      painel: {}
    };
  },

  methods: {
    loginSistema() {
      if (this.login.user && this.login.pass) {
        this.logado = true;
      } else {
        alert('Preencha usuário e senha');
      }
    },

    enviar() {
      if (!this.entrada) return;

      this.mensagens.push({ texto: this.entrada, tipo: 'user' });

      this.pacientes.push({
        senha: Math.floor(Math.random() * 900),
        nome: this.entrada,
        prioridade: 'Média',
        cl: 'media',
        sala: 'Sala 2',
        medico: 'Dr. João'
      });

      this.entrada = '';
    },

    chamarPaciente() {
      if (this.pacientes.length === 0) return;

      this.painel = this.pacientes.shift();
      document.getElementById('som').play();
    },

    apagarRegistros() {
      this.pacientes = [];
      this.painel = {};
    }
  }
}).mount('#app');