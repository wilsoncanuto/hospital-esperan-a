const { createApp } = Vue;

createApp({
  data() {
    return {
      logado: false,
      login: { user: "", pass: "" },

      mensagens: [],
      entrada: "",
      etapa: 0,
      contador: parseInt(localStorage.getItem("contador") || "1"),

      pacienteTemp: {},
      pacientes: JSON.parse(localStorage.getItem("pacientes") || "[]"),

      painel: { senha: "", nome: "", sala: "", medico: "" },

      repeticoes: 0,
      intervalo: null
    };
  },

  methods: {
    /* LOGIN */
    loginSistema() {
      if (this.login.user === "admin" && this.login.pass === "1234") {
        this.logado = true;
      } else {
        alert("Usuário ou senha inválidos");
      }
    },

    /* CHAT */
    enviar() {
      if (!this.entrada) return;

      this.mensagens.push({ texto: this.entrada, tipo: "user" });

      if (this.etapa === 0) {
        this.pacienteTemp.nome = this.entrada;
        this.mensagens.push({ texto: "Qual o sintoma?", tipo: "bot" });
        this.etapa = 1;
      } 
      else if (this.etapa === 1) {
        this.pacienteTemp.sintoma = this.entrada;
        this.mensagens.push({ texto: "Dor de 0 a 10", tipo: "bot" });
        this.etapa = 2;
      } 
      else {
        this.pacienteTemp.dor = parseInt(this.entrada) || 0;
        this.pacienteTemp.senha = this.novaSenha();

        if (this.pacienteTemp.dor <= 3) {
          Object.assign(this.pacienteTemp, {
            prioridade: "Leve", sala: 10, medico: "Dr. Fábio", cl: "leve"
          });
        } else if (this.pacienteTemp.dor <= 6) {
          Object.assign(this.pacienteTemp, {
            prioridade: "Média", sala: 15, medico: "Dra. Karina", cl: "media"
          });
        } else {
          Object.assign(this.pacienteTemp, {
            prioridade: "Grave", sala: 20, medico: "Dra. Fabiana", cl: "grave"
          });
        }

        this.pacientes.push(this.pacienteTemp);
        localStorage.setItem("pacientes", JSON.stringify(this.pacientes));
        this.mensagens.push({ texto: "Senha gerada: " + this.pacienteTemp.senha, tipo: "bot" });

        this.pacienteTemp = {};
        this.etapa = 0;
      }

      this.entrada = "";
    },

    novaSenha() {
      const s = "A" + String(this.contador).padStart(3, "0");
      this.contador++;
      localStorage.setItem("contador", this.contador);
      return s;
    },

    /* CHAMADA */
    chamarPaciente() {
      if (!this.pacientes.length) return;

      const p = this.pacientes.shift();
      localStorage.setItem("pacientes", JSON.stringify(this.pacientes));

      this.painel = {
        senha: p.senha,
        nome: p.nome,
        sala: "Sala " + p.sala,
        medico: p.medico
      };

      this.repeticoes = 0;
      if (this.intervalo) clearInterval(this.intervalo);

      const executar = () => {
        if (this.repeticoes >= 4) {
          clearInterval(this.intervalo);
          return;
        }
        document.getElementById("som").play();
        this.falar(p);
        this.repeticoes++;
      };

      executar();
      this.intervalo = setInterval(executar, 10000);
    },

    falar(p) {
      const fala = new SpeechSynthesisUtterance(
        `Senha ${p.senha.split("").join(" ")}. Paciente ${p.nome}. Sala ${p.sala}. Médico ${p.medico}`
      );
      fala.lang = "pt-BR";
      speechSynthesis.speak(fala);
    },

    apagarRegistros() {
      if (confirm("Deseja apagar todos os registros?")) {
        this.pacientes = [];
        localStorage.removeItem("pacientes");
      }
    }
  }
}).mount("#app");