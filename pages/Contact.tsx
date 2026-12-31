import React, { useState } from 'react';
import { BotaoWhats } from '../components/Blocos';
import { IconeMarca } from '../components/Icones';
import { BotoesRedes } from '../components/Redes';
import { CONTACT_INFO, NEIGHBORHOODS, SERVICES_DATA } from '../constants';
import { whatsappLink } from '../lib/whatsapp';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', neighborhood: '', service: '', period: '', message: '' });
  const campo = (nome: 'name' | 'neighborhood' | 'service' | 'period' | 'message') => ({
    id: `contato-${nome}`,
    value: formData[nome],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setFormData({ ...formData, [nome]: e.target.value }),
  });

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      `Olá Jessica! Meu nome é ${formData.name}.`,
      `Bairro: ${formData.neighborhood}.`,
      `Gostaria de informações sobre: ${formData.service}.`,
      formData.period && `Melhor período: ${formData.period}.`,
      formData.message,
    ].filter(Boolean);
    window.open(whatsappLink(lines.join('\n')), '_blank', 'noopener');
  };

  return (
    <>
      <section className="pag">
        <h1>Vamos <em>conversar?</em></h1>
        <p className="intro">Me conte o que você está sentindo, e eu respondo pelo WhatsApp. Pode escrever do seu jeito, sem se preocupar com termos médicos.</p>
        <div className="duo ctt">
          <div className="ficha">
            <h2>Conte um pouco <em>sobre você</em></h2>
            <form onSubmit={handleSubmitForm} className="form">
              <div>
                <label htmlFor="contato-name">Seu nome</label>
                <input required type="text" autoComplete="name" placeholder="Como posso te chamar?" {...campo('name')} />
              </div>
              <div>
                <label htmlFor="contato-neighborhood">Seu bairro</label>
                <input required type="text" placeholder="Ex: Vila Mariana" {...campo('neighborhood')} />
              </div>
              <div>
                <label htmlFor="contato-service">O que você procura</label>
                <select required {...campo('service')}>
                  <option value="">Selecione</option>
                  {SERVICES_DATA.map((s) => <option key={s.id} value={s.title}>{s.title}</option>)}
                  <option value="ainda não sei qual atendimento é o indicado">Ainda não sei, quero ajuda</option>
                </select>
              </div>
              <div>
                <label htmlFor="contato-period">Melhor horário para você</label>
                <select {...campo('period')}>
                  <option value="">Tanto faz</option>
                  <option value="Manhã">Manhã</option>
                  <option value="Tarde">Tarde</option>
                  <option value="Noite (até 20h)">Noite (até 20h)</option>
                </select>
              </div>
              <div className="tudo">
                <label htmlFor="contato-message">O que você está sentindo</label>
                <textarea rows={4} placeholder="Ex: dor no joelho ao subir escada, cirurgia recente, medo de cair" {...campo('message')} />
              </div>
              <button type="submit" className="btn tudo"><IconeMarca nome="whatsapp" />Enviar pelo WhatsApp</button>
              <p className="tudo">O WhatsApp abre com a mensagem pronta. Você pode ler e mudar o que quiser antes de enviar.</p>
            </form>
          </div>
          <div>
            <dl className="infos">
              <dt>Onde atendo</dt>
              <dd>Na sua casa, nestes bairros: {NEIGHBORHOODS.join(', ')}. Mora em outro bairro? Me pergunte.</dd>
              <dt>Horários</dt>
              <dd>Segunda a sexta: 7h às 20h.<br />Sábado: 7h às 12h.<br />Respondo as mensagens do WhatsApp todos os dias.</dd>
              <dt>E-mail</dt>
              <dd><a className="lnk" href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a></dd>
            </dl>
            <BotaoWhats href={whatsappLink()}>Conversar agora</BotaoWhats>
            <p className="mais">Se for mais fácil para você, um filho, neto ou cuidador pode me escrever.</p>
          </div>
        </div>
      </section>
      <section className="semtopo redesec">
        <div className="cab"><h2>Me acompanhe <em>no Instagram</em></h2><BotoesRedes /></div>
      </section>
    </>
  );
};

export default Contact;
