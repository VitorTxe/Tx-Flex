# Recuperação de senha com Brevo

1. No Brevo, gere uma **chave de API**, em SMTP & API > Chaves de API. A chave SMTP não serve para esta integração.
2. Cadastre e verifique o remetente no Brevo.
3. Preencha no `.env`, somente no servidor:

   ```dotenv
   BREVO_API_KEY=
   BREVO_FROM_EMAIL=
   BREVO_FROM_NAME=Tx Flex
   APP_URL=http://localhost:5173
   ```

   `BREVO_FROM_EMAIL` deve conter somente o endereço de e-mail verificado. Em produção, use a URL HTTPS pública do site em `APP_URL` e configure as mesmas variáveis no ambiente de hospedagem. Reinicie o servidor local depois de alterar o `.env`.

4. Solicite a recuperação pela tela de entrada e confira a entrega nos logs transacionais do Brevo. Nenhum e-mail de teste é enviado automaticamente pela configuração.

O servidor usa `POST https://api.brevo.com/v3/smtp/email`, com HTML e texto simples. Os links continuam válidos por 30 minutos e são de uso único. Sem as configurações, o envio falha; o servidor não imprime o token nem o link. A resposta pública continua genérica para preservar a privacidade dos cadastros.

Documentação: https://developers.brevo.com/docs/send-a-transactional-email

## Diagnóstico

Se o Brevo responder `unauthorized` com `unrecognised IP address`, revise o IP do servidor em https://app.brevo.com/security/authorised_ips. Autorize somente o IP do ambiente que executa o site. Não é necessário desativar a proteção por IP.

A chave precisa permitir o envio de e-mails transacionais. Uma chave restrita pode retornar `permission_denied` para consultas de conta/remetentes mesmo quando possui permissão de envio; isso, isoladamente, não prova falha no envio.
