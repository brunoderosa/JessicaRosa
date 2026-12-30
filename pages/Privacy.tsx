import React from 'react';
import { CONTACT_INFO } from '../constants';
import { setCookieChoice } from '../lib/analytics';

const Privacy: React.FC = () => (
  <section className="pag">
    <div className="simples-pag">
      <h1>Política de privacidade <em>e cookies</em></h1>

      <p>
        Este site é de Jessica Rosa, fisioterapeuta ({CONTACT_INFO.crefito}). Ele não tem área de login. A ficha da
        página de contato só monta a mensagem e abre o WhatsApp: o site não guarda o que você escreve, que fica só na
        conversa com a Jessica.
      </p>

      <h2>O que é medido no site</h2>
      <p>
        Se você aceitar os cookies, o site usa o Google Analytics para contar visitas, ver quais páginas são mais lidas,
        de qual cidade ou bairro aproximado vêm as visitas e quantas pessoas clicam no botão do WhatsApp. Esses dados são
        estatísticos e não identificam você pelo nome. Nenhuma informação de saúde é coletada pelo site.
      </p>
      <p>
        Se você recusar, o Google Analytics não grava cookies no seu navegador e recebe apenas sinais sem identificação,
        conforme o Modo de Consentimento do Google.
      </p>

      <h2>Seus direitos (LGPD)</h2>
      <p>
        Você pode mudar sua escolha a qualquer momento no botão abaixo. Para tirar dúvidas ou pedir informações sobre
        seus dados, escreva para {CONTACT_INFO.email} ou fale pelo WhatsApp.
      </p>

      <div className="duas">
        <button type="button" onClick={() => setCookieChoice('aceito')}>
          Aceitar cookies
        </button>
        <button type="button" onClick={() => setCookieChoice('recusado')}>
          Recusar cookies
        </button>
      </div>
      <p>Última atualização: dezembro de 2026.</p>
    </div>
  </section>
);

export default Privacy;
