import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";
import type { CipherGCMTypes } from "node:crypto";

class Crypt {
    private readonly key: Buffer;
    private readonly algorithm: CipherGCMTypes;

    constructor() {
        const key = Buffer.from(process.env.CRYPT_SECRETKEY, "base64");
        if (!key) {
            throw new Error("CRYPT: SECRETKEY não configurada");
        } else if (key.length !== 32) {
            throw new Error("CRYPT: SECRETKEY comprimento de chave inválido");
        }
        this.key = key;
        this.algorithm = "aes-256-gcm";
    }

    encrypt(plainText: string) {
        const iv: Buffer = randomBytes(12);
        const cipher = createCipheriv(this.algorithm, this.key, iv, { authTagLength: 16 });

        const encryptedData = Buffer.concat([
            cipher.update(plainText, "utf8"),
            cipher.final()
        ]);

        const authTag = cipher.getAuthTag();

        return { encryptedData: encryptedData.toString("hex"), authTag: authTag.toString("hex"), iv: iv.toString("hex") };
    }

    decrypt(encryptedData: string, authTag: string, iv: string): string | undefined {
        const decipher = createDecipheriv(this.algorithm, this.key, Buffer.from(iv, "hex"), { authTagLength: 16 });
        decipher.setAuthTag(Buffer.from(authTag, "hex"));

        try {
            const decryptedData = Buffer.concat([
                decipher.update(Buffer.from(encryptedData, "hex")),
                decipher.final()
            ]);

            return decryptedData.toString("utf-8");
        } catch (error) {
            return undefined;
        }
    }
}

export default Crypt;