import nodemailer from 'nodemailer';
import { EmailProvider, EnquiryPayload } from '../interfaces';

export class NodemailerAdapter implements EmailProvider {
  private transporter: nodemailer.Transporter | null = null;

  constructor(
    private host: string,
    private port: number,
    private salesInbox: string
  ) {}

  private async getTransporter(): Promise<nodemailer.Transporter> {
    if (this.transporter) return this.transporter;

    if (this.host === 'mailpit') {
      this.transporter = nodemailer.createTransport({
        host: this.host,
        port: this.port,
        secure: false,
      });
    } else {
      const testAccount = await nodemailer.createTestAccount();
      this.transporter = nodemailer.createTransport({
        host: testAccount.smtp.host,
        port: testAccount.smtp.port,
        secure: testAccount.smtp.secure,
        auth: {
          user: testAccount.user,
          pass: testAccount.pass,
        },
      });
    }

    return this.transporter;
  }

  async sendEnquiry(payload: EnquiryPayload): Promise<void> {
    const transporter = await this.getTransporter();
    const info = await transporter.sendMail({
      from: '"Storefront Enquiries" <noreply@veloce-store.local>',
      to: this.salesInbox,
      replyTo: payload.customerEmail,
      subject: `Product Enquiry: ${payload.productTitle} (#${payload.productId})`,
      text: [
        `Product: ${payload.productTitle} (ID: ${payload.productId})`,
        `Customer Name: ${payload.customerName}`,
        `Customer Email: ${payload.customerEmail}`,
        `Message:\n${payload.message}`,
      ].join('\n\n'),
    });

    const previewUrl = nodemailer.getTestMessageUrl(info);
    if (previewUrl) {
      console.log('Preview sent email at:', previewUrl);
    }
  }
}


