/* Configurações gerais do site.
   Preencha os campos vazios quando tiver os dados reais. */
window.SITE = {
  name: "Laitart Tech",
  founder: "Lucas Matheus Laitart",
  tagline: "Desenvolvimento de soluções digitais sob medida.",

  // Contato — somente dígitos com DDI. Ex.: "5541999999999"
  whatsapp: "5554999258389",
  email: "contato@laitarttech.com.br",

  // Formulário: serviço FormSubmit (formsubmit.co). Na primeira mensagem enviada, ele manda um e-mail
  // de ativação para o endereço acima; é preciso clicar em "Activate Form" uma vez.
  // Pode ser trocado por outro serviço (Formspree, Getform, etc.) colando a URL aqui.
  // Sem URL, o formulário abre o WhatsApp (ou o e-mail) com a mensagem pronta.
  formEndpoint: "https://formsubmit.co/ajax/contato@laitarttech.com.br",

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
