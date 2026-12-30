import React from 'react';
import { CONTACT_INFO } from '../constants';
import { setCookieChoice } from '../lib/analytics';

const Privacy: React.FC = () => (
  <div className="pt-32 pb-16">
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-[#4A3A3D] leading-relaxed">
      <h1 className="text-4xl md:text-5xl font-bold text-[#2D1A1E] font-serif tracking-tight">Política de privacidade e cookies</h1>

      <p>
        Este site é de Jessica Rosa, fisioterapeuta ({CONTACT_INFO.crefito}). Ele não tem formulário nem área de login:
        o contato é feito pelo WhatsApp, e o que você escreve lá fica só na conversa com a Jessica.
      </p>

      <h2 className="text-2xl font-bold text-[#2D1A1E] font-serif pt-2">O que é medido no site</h2>
      <p>
        Se você aceitar os cookies, o site usa o Google Analytics para contar visitas, ver quais páginas são mais lidas,
        de qual cidade ou bairro aproximado vêm as visitas e quantas pessoas clicam no botão do WhatsApp. Esses dados são
        estatísticos e não identificam você pelo nome. Nenhuma informação de saúde é coletada pelo site.
      </p>
      <p>
        Se você recusar, o Google Analytics não grava cookies no seu navegador e recebe apenas sinais sem identificação,
        conforme o Modo de Consentimento do Google.
      </p>

      <h2 className="text-2xl font-bold text-[#2D1A1E] font-serif pt-2">Seus direitos (LGPD)</h2>
      <p>
        Você pode mudar sua escolha a qualquer momento no botão abaixo. Para tirar dúvidas ou pedir informações sobre
        seus dados, escreva para {CONTACT_INFO.email} ou fale pelo WhatsApp.
      </p>

      <div className="flex flex-wrap gap-3 pt-2">
        <button type="button" onClick={() => setCookieChoice('aceito')} className="px-5 py-3 rounded-xl bg-[#3D2B2E] text-white text-sm font-bold hover:bg-primary">
          Aceitar cookies
        </button>
        <button type="button" onClick={() => setCookieChoice('recusado')} className="px-5 py-3 rounded-xl border border-[#3D2B2E]/25 text-sm font-bold text-[#3D2B2E] hover:bg-rose-soft">
          Recusar cookies
        </button>
      </div>
      <p className="text-sm text-[#6E5A5D]">Última atualização: dezembro de 2026.</p>
    </div>
  </div>
);

export default Privacy;
