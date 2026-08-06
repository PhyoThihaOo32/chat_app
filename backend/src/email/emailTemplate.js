const APP_NAME = "Chat App";
const BRAND = "#4f46e5";

// userName comes from your signup form, so it's untrusted input.
// Without escaping, a name containing < or " breaks the markup.
const escapeHtml = (value) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

// Only allow http/https so a malformed value can't become `javascript:`.
const safeUrl = (value) => {
  try {
    const parsed = new URL(String(value));
    return ["http:", "https:"].includes(parsed.protocol) ? parsed.href : "#";
  } catch {
    return "#";
  }
};

export const createWelcomeEmail = ({ userName, url }) => {
  const rawName = String(userName ?? "").trim();
  const name = escapeHtml(rawName) || "there";
  const link = safeUrl(url);
  const year = new Date().getFullYear();

  const subject = `Welcome to ${APP_NAME}, ${rawName || "friend"}!`;

  const html = `<!DOCTYPE html>
<html lang="en" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="x-apple-disable-message-reformatting">
  <meta name="color-scheme" content="light dark">
  <meta name="supported-color-schemes" content="light dark">
  <title>${escapeHtml(subject)}</title>
  <!--[if mso]>
  <noscript><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml></noscript>
  <![endif]-->
  <style>
    @media only screen and (max-width: 620px) {
      .sm-w-full { width: 100% !important; }
      .sm-px { padding-left: 24px !important; padding-right: 24px !important; }
      .sm-h1 { font-size: 24px !important; }
    }
  </style>
</head>
<body style="margin:0; padding:0; width:100%; background-color:#f4f4f7; -webkit-font-smoothing:antialiased;">

  <!-- Preheader: inbox preview line, hidden in the body -->
  <div style="display:none; max-height:0; overflow:hidden; mso-hide:all; font-size:1px; line-height:1px; color:#f4f4f7; opacity:0;">
    Your ${APP_NAME} account is ready &mdash; jump in and start chatting.&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;
  </div>

  <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color:#f4f4f7;">
    <tr>
      <td align="center" style="padding:32px 12px;">

        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="600" class="sm-w-full"
               style="width:600px; max-width:600px; background-color:#ffffff; border-radius:12px; overflow:hidden; box-shadow:0 1px 3px rgba(0,0,0,0.08);">

          <!-- Header -->
          <tr>
            <td align="center" style="background-color:${BRAND}; padding:28px 32px;">
              <span style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif; font-size:20px; font-weight:700; color:#ffffff; letter-spacing:-0.2px;">
                ${APP_NAME}
              </span>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td class="sm-px" style="padding:40px 48px 8px 48px; font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
              <h1 class="sm-h1" style="margin:0 0 16px 0; font-size:28px; line-height:1.25; font-weight:700; color:#1a1a2e; letter-spacing:-0.4px;">
                Welcome, ${name}!
              </h1>
              <p style="margin:0 0 16px 0; font-size:16px; line-height:1.6; color:#4a4a68;">
                Your account is ready. ${APP_NAME} is where your conversations live &mdash; start a chat, share what matters, and keep everyone in the loop.
              </p>
              <p style="margin:0 0 32px 0; font-size:16px; line-height:1.6; color:#4a4a68;">
                Click below to open your inbox and send your first message.
              </p>
            </td>
          </tr>

          <!-- Button -->
          <tr>
            <td class="sm-px" align="left" style="padding:0 48px 32px 48px;">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td align="center" bgcolor="${BRAND}" style="border-radius:8px;">
                    <!--[if mso]>
                    <v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word"
                                 href="${link}" style="height:48px;v-text-anchor:middle;width:220px;" arcsize="17%" stroke="f" fillcolor="${BRAND}">
                      <w:anchorlock/>
                      <center style="color:#ffffff;font-family:Arial,sans-serif;font-size:16px;font-weight:bold;">Start chatting</center>
                    </v:roundrect>
                    <![endif]-->
                    <!--[if !mso]><!-- -->
                    <a href="${link}"
                       style="display:inline-block; padding:14px 32px; font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif; font-size:16px; font-weight:600; line-height:1; color:#ffffff; text-decoration:none; border-radius:8px; background-color:${BRAND};">
                      Start chatting
                    </a>
                    <!--<![endif]-->
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Fallback link -->
          <tr>
            <td class="sm-px" style="padding:0 48px 40px 48px; font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
              <p style="margin:0 0 6px 0; font-size:13px; line-height:1.5; color:#8a8aa3;">
                Button not working? Paste this into your browser:
              </p>
              <p style="margin:0; font-size:13px; line-height:1.5; word-break:break-all;">
                <a href="${link}" style="color:${BRAND}; text-decoration:underline;">${link}</a>
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:24px 48px; background-color:#fafafc; border-top:1px solid #ececf2; font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
              <p style="margin:0 0 4px 0; font-size:13px; line-height:1.5; color:#8a8aa3;">
                You're receiving this because an account was created with this email address.
              </p>
              <p style="margin:0; font-size:13px; line-height:1.5; color:#8a8aa3;">
                &copy; ${year} ${APP_NAME}
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  // Plain-text alternative — HTML-only messages score worse with spam filters.
  const text = [
    `Welcome, ${rawName || "there"}!`,
    ``,
    `Your ${APP_NAME} account is ready.`,
    `${APP_NAME} is where your conversations live - start a chat, share what`,
    `matters, and keep everyone in the loop.`,
    ``,
    `Start chatting: ${link}`,
    ``,
    `You're receiving this because an account was created with this email address.`,
    `(c) ${year} ${APP_NAME}`,
  ].join("\n");

  return { subject, html, text };
};
