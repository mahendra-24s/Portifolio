/**
 * Google Apps Script Web App for Mahendra Bokka's Portfolio Direct Message Form
 *
 * Deploy under mahendrabokka24@gmail.com:
 * 1. Go to https://script.google.com/ and create a New Project.
 * 2. Paste this entire script and save.
 * 3. Click Deploy -> New deployment -> Web app:
 *    - Execute as: Me (mahendrabokka24@gmail.com)
 *    - Who has access: Anyone
 * 4. Copy the Web App URL and set VITE_CONTACT_WEBHOOK_URL in your .env file.
 *
 * When a visitor submits the DM form:
 * - You receive their message at mahendrabokka24@gmail.com (with Reply-To set to them).
 * - They immediately receive a greeting + your availability directly from mahendrabokka24@gmail.com.
 */

const OWNER_EMAIL = 'mahendrabokka24@gmail.com';
const OWNER_NAME = 'Mahendra Bokka';

function doPost(e) {
  try {
    const payload = JSON.parse(e.postData.contents || '{}');
    const name = (payload.name || '').trim();
    const senderEmail = (payload.email || '').trim();
    const subject = (payload.subject || 'Portfolio Direct Message').trim();
    const message = (payload.message || '').trim();
    const availabilitySummary = (payload.availabilitySummary || '').trim();
    const greetingMessage = (payload.greetingMessage || '').trim();

    if (!name || !senderEmail || !message) {
      return ContentService.createTextOutput(
        JSON.stringify({ ok: false, error: 'Missing required fields' })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    // 1. Deliver the Direct Message to Mahendra's Gmail
    MailApp.sendEmail({
      to: OWNER_EMAIL,
      replyTo: senderEmail,
      subject: `[Portfolio DM] ${subject} — from ${name}`,
      body: [
        `New Direct Message from your portfolio:`,
        ``,
        `Name: ${name}`,
        `Email: ${senderEmail}`,
        `Topic: ${subject}`,
        ``,
        `Message:`,
        message,
        ``,
        `---`,
        `Auto-reply sent to ${senderEmail} with availability: ${availabilitySummary}`
      ].join('\n')
    });

    // 2. Send Greeting + Availability Reply directly from mahendrabokka24@gmail.com
    const replyBody =
      greetingMessage ||
      [
        `Hi ${name},`,
        ``,
        `Thank you for reaching out regarding "${subject}". I have received your message and appreciate you connecting with me.`,
        ``,
        `Availability:`,
        availabilitySummary ||
          'I am currently available for engineering discussions, project collaborations, and full-time/internship opportunities (Mon–Sat, 10:00 AM – 8:00 PM IST). I typically respond personally within 12–24 hours.',
        ``,
        `Best regards,`,
        `${OWNER_NAME}`,
        `B.Tech ECE · Founder, AlgoFolio (https://ivannus.in/)`,
        `GitHub: https://github.com/mahendra-24s | LinkedIn: https://www.linkedin.com/in/mahendra-24s/`
      ].join('\n');

    MailApp.sendEmail({
      to: senderEmail,
      name: OWNER_NAME,
      subject: `Re: ${subject} — Thank you for reaching out!`,
      body: replyBody
    });

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true, mode: 'apps-script' })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
