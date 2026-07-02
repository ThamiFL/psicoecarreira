// =====================================================================
// ContactForm.jsx
// -----------------------------------------------------------------------
// Formulário de contato com validação client-side e estados de envio
// (idle, submitting, success, error). Mantém os dados no estado do
// componente via useState — para um formulário deste tamanho, não há
// necessidade de uma lib de formulários externa.
// =====================================================================

import { useState } from 'react';
import Button from '../UI/Button';

// Estado inicial dos campos — usado tanto no useState quanto para
// resetar o formulário depois de um envio bem-sucedido.
const INITIAL_FORM = { name: '', email: '', phone: '', message: '' };

function ContactForm() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  // status: 'idle' | 'submitting' | 'success' | 'error'
  const [status, setStatus] = useState('idle');

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Limpa o erro do campo assim que o usuário começa a corrigi-lo,
    // dando feedback imediato em vez de esperar um novo submit.
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  // Validação simples client-side. Retorna um objeto de erros — vazio
  // significa formulário válido.
  function validate() {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Informe seu nome.';
    if (!formData.email.trim()) {
      nextErrors.email = 'Informe seu e-mail.';
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      nextErrors.email = 'Informe um e-mail válido.';
    }
    if (!formData.message.trim()) nextErrors.message = 'Escreva sua mensagem.';
    return nextErrors;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus('submitting');

    try {
      // NOTA DE INTEGRAÇÃO:
      // Este projeto não inclui um backend próprio. Para receber os
      // e-mails de verdade, substitua o bloco abaixo por uma chamada
      // real a um serviço de formulários (ex: Formspree, EmailJS) ou
      // a uma API própria, por exemplo:
      //
      // await fetch('https://formspree.io/f/SEU_ID', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(formData),
      // });
      //
      // Por enquanto, simulamos um envio bem-sucedido após um pequeno
      // atraso, para que o fluxo de UI (loading/sucesso/erro) já
      // esteja pronto para a integração real.
      await new Promise((resolve) => setTimeout(resolve, 900));

      setStatus('success');
      setFormData(INITIAL_FORM);
    } catch {
      setStatus('error');
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="contact-form__field">
        <label htmlFor="name">Nome</label>
        <input
          id="name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'name-error' : undefined}
        />
        {errors.name && (
          <span id="name-error" className="contact-form__error" role="alert">
            {errors.name}
          </span>
        )}
      </div>

      <div className="contact-form__row">
        <div className="contact-form__field">
          <label htmlFor="email">E-mail</label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email && (
            <span id="email-error" className="contact-form__error" role="alert">
              {errors.email}
            </span>
          )}
        </div>

        <div className="contact-form__field">
          <label htmlFor="phone">Telefone (opcional)</label>
          <input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} />
        </div>
      </div>

      <div className="contact-form__field">
        <label htmlFor="message">Mensagem</label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={formData.message}
          onChange={handleChange}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'message-error' : undefined}
        />
        {errors.message && (
          <span id="message-error" className="contact-form__error" role="alert">
            {errors.message}
          </span>
        )}
      </div>

      <Button type="submit" variant="primary" onClick={undefined}>
        {status === 'submitting' ? 'Enviando…' : 'Enviar mensagem'}
      </Button>

      {/* Mensagens de status — anunciadas a leitores de tela via aria-live */}
      <div aria-live="polite" className="contact-form__status">
        {status === 'success' && (
          <p className="contact-form__success">Mensagem enviada com sucesso! Retornaremos em breve.</p>
        )}
        {status === 'error' && (
          <p className="contact-form__error">Não foi possível enviar agora. Tente novamente em instantes.</p>
        )}
      </div>
    </form>
  );
}

export default ContactForm;
