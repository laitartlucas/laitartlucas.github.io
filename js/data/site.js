/* Configurações gerais do site.
   Preencha os campos vazios quando tiver os dados reais. */
window.SITE = {
  name: "Laitart Tech",
  founder: "Lucas Matheus Laitart",
  tagline: "Desenvolvimento de soluções digitais sob medida.",

  // Contato — somente dígitos com DDI. Ex.: "5541999999999"
  whatsapp: "5554999444593",
  email: "contato@laitarttech.com.br",

  // Formulário: serviço Web3Forms (web3forms.com). A chave é gerada no site deles com o e-mail que
  // recebe as mensagens; ela é pública por natureza e só permite enviar para esse e-mail.
  // Sem chave, o formulário abre o WhatsApp (ou o e-mail) com a mensagem pronta.
  formEndpoint: "https://api.web3forms.com/submit",
  formAccessKey: "e11bb196-9d89-4196-9b64-d48d8414deb7",

  // Redes profissionais: só aparecem no rodapé quando preenchidas.
  socials: {
    LinkedIn: "https://www.linkedin.com/in/lucas-matheus-laitart-42503b210/",
    GitHub: "https://github.com/laitartlucas",
    Instagram: "https://www.instagram.com/laitartlucas/"
  },

  // Foto na seção Sobre (opcional). Ex.: "assets/lucas.jpg"
  photo: "assets/lucas-sobre.jpg",

  // Analytics: cole o ID quando existir (ex.: "G-XXXXXXXXXX"). Carregado em js/main.js.
  analyticsId: ""
};
