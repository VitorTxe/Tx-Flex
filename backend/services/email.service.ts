
export interface SendPasswordResetEmailParams {
  toEmail: string;
  userName: string;
  resetUrl: string;
}

export async function sendPasswordResetEmail({
  toEmail,
  userName,
  resetUrl,
}: SendPasswordResetEmailParams): Promise<{ success: boolean; id?: string; error?: string }> {
  const apiKey = process.env.BREVO_API_KEY?.trim();
  const fromEmail = process.env.BREVO_FROM_EMAIL?.trim();
  const fromName = process.env.BREVO_FROM_NAME?.trim() || "Tx Flex";

  if (!apiKey || !fromEmail) {
    console.error("[Brevo] Configure BREVO_API_KEY e BREVO_FROM_EMAIL para enviar e-mails.");
    return { success: false, error: "Serviço de e-mail não configurado." };
  }

  if (apiKey.startsWith("xsmtpsib-")) {
    console.error("[Brevo] BREVO_API_KEY contém uma chave SMTP. Gere uma chave de API na aba Chaves de API do Brevo.");
    return { success: false, error: "Configure uma chave de API do Brevo, em vez de uma chave SMTP." };
  }

  const escapedName = escapeHtml(userName);
  const escapedUrl = escapeHtml(resetUrl);

  try {
    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "api-key": apiKey,
        accept: "application/json",
        "content-type": "application/json",
      },
      signal: AbortSignal.timeout(10_000),
      body: JSON.stringify({
        sender: { email: fromEmail, name: fromName },
        to: [{ email: toEmail, name: userName }],
        subject: "Recuperação de Senha · Tx Flex",
        textContent: `Olá, ${userName}. Para criar uma nova senha no Tx Flex, acesse: ${resetUrl}\nEste link expira em 30 minutos e só pode ser utilizado uma vez. Se você não solicitou a alteração, ignore esta mensagem.`,
        htmlContent: `
        <!DOCTYPE html>
        <html lang="pt-BR">
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Redefinição de Senha</title>
        </head>
        <body style="margin: 0; padding: 0; background-color: #231f20; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #f0f2f4;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #231f20; padding: 40px 20px;">
            <tr>
              <td align="center">
                <table role="presentation" width="100%" style="max-width: 520px; background-color: #2d292a; border: 1px solid #494546; border-radius: 16px; padding: 36px 32px;">
                  <tr>
                    <td align="center" style="padding-bottom: 24px;">
                      <span style="font-size: 18px; font-weight: 900; letter-spacing: -0.04em; color: #f0f2f4;">
                        Tx <span style="color: #01e3fd;">Flex</span>
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td style="font-size: 20px; font-weight: 800; color: #f0f2f4; padding-bottom: 12px; text-align: center;">
                      Redefinição de Senha
                    </td>
                  </tr>
                  <tr>
                    <td style="font-size: 14px; line-height: 1.6; color: #b8b6b7; padding-bottom: 24px; text-align: center;">
                      Olá, <strong>${escapedName}</strong>.<br>
                      Recebemos uma solicitação para redefinir a senha da sua conta no Tx Flex. Clique no botão abaixo para cadastrar uma nova senha:
                    </td>
                  </tr>
                  <tr>
                    <td align="center" style="padding-bottom: 28px;">
                      <a href="${escapedUrl}" target="_blank" style="display: inline-block; background-color: #01e3fd; color: #231f20; font-size: 14px; font-weight: 900; text-decoration: none; padding: 14px 28px; border-radius: 12px; text-transform: uppercase; letter-spacing: 0.05em;">
                        Criar Nova Senha
                      </a>
                    </td>
                  </tr>
                  <tr>
                    <td style="font-size: 12px; line-height: 1.5; color: #737373; border-top: 1px solid #2a2a2a; padding-top: 20px; text-align: center;">
                      Este link expira em <strong>30 minutos</strong> e só pode ser utilizado uma vez.<br>
                      Se você não solicitou a alteração, por favor ignore esta mensagem. Sua conta permanece segura.
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </body>
        </html>
        `,
      }),
    });

    const data = await response.json().catch(() => null) as { messageId?: string; code?: string; message?: string } | null;
    if (!response.ok || !data?.messageId) {
      const diagnostic = /unrecognised IP|unrecognized IP/i.test(data?.message ?? "")
        ? "IP do servidor não autorizado. Confira https://app.brevo.com/security/authorised_ips"
        : data?.code === "permission_denied"
        ? "A chave não tem permissão para enviar e-mails transacionais."
        : response.status === 401
        ? "Autenticação recusada. Confira a chave de API e os IPs autorizados."
        : "Confira os registros transacionais e a verificação do remetente no Brevo.";
      console.error(`[Brevo] Envio não confirmado (HTTP ${response.status}). ${diagnostic}`);
      return { success: false, error: "Não foi possível enviar o e-mail de recuperação." };
    }

    return { success: true, id: data.messageId };
  } catch {
    console.error("[Brevo] Falha de conexão ao enviar e-mail de recuperação.");
    return { success: false, error: "Não foi possível conectar ao serviço de e-mail." };
  }
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]!);
}
