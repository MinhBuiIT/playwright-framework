import CryptoJS from 'crypto-js';

export class CommonUtil {
  private readonly key: string;
  constructor() {
    if (!process.env.ENCRYPTION_KEY) {
      throw new Error('ENCRYPTION_KEY is not defined in environment variables');
    }
    this.key = process.env.ENCRYPTION_KEY;
  }

  /**
   * encrypt string
   * @param value
   * @returns string
   */
  public encryptString(value: string): string {
    return CryptoJS.AES.encrypt(value, this.key).toString();
  }

  /**
   * decrypt string
   *
   * @param encryptedValue
   * @returns
   */
  public decryptString(encryptedValue: string): string {
    return CryptoJS.AES.decrypt(encryptedValue, this.key).toString(CryptoJS.enc.Utf8);
  }
}
