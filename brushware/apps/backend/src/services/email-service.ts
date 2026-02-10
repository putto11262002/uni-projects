import nodemailer from "nodemailer";
import _config from "../config";
import path from "path";
export interface IMailConfig {
  port?: number;
  host: string;
  user: string;
  pass: string;
  secure: boolean;
}

class MailService {
  private transporter!: nodemailer.Transporter;
  private static instance: MailService;
  private config!: IMailConfig;
  private constructor() {}

  static async init(config: IMailConfig) {
    MailService.instance = new MailService();
    if (_config.nodeEnv !== "production") {
      const account = await nodemailer.createTestAccount();
      config = {
        host: "smtp.ethereal.email",
        port: account.smtp.port,
        user: account.user,
        pass: account.pass,
        secure: account.smtp.secure
      };

      console.log(path.resolve(__dirname))

      console.log(
        "Ethereal account: %s, password %s",
        account.user,
        account.pass
      );
    }

    MailService.instance.config = config;

    MailService.instance.transporter = nodemailer.createTransport({
      port: config.port || 465,
      host: config.host,
      secure: config.secure,
      auth: {
        user: config.user,
        pass: config.pass
      }
    });

    console.log("Verifying mail server connection")

    const verify = await MailService.instance.transporter.verify();
    if (!verify){
      throw Error("Mail service is not ready")
    }
    console.log("Connected to mail server")
  }

  public static async getMailService() {
    if (!MailService.instance) {
      throw Error("Please intialise mail service first");
    }
    return MailService.instance;
  }

  public async sendMail(
    to: string,
    subject: string,
    html: string,
    text?: string
  ) {
    const info = await this.transporter.sendMail({
      from: `NZ Brush <${this.config.user}>`,
      sender: `NZ Brush <${this.config.user}>`,
      to,
      subject,
      html,
      text
    });
    return info
  }
}

export default MailService;
