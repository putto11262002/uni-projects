import dotenv from "dotenv"
import { z}  from "zod"
dotenv.config()

const Config = z.object({
    port: z.number().or(z.string().transform((val, ctx) => {
        if(typeof val === "number") return val;
        const parsed = parseInt(val)
        if(isNaN(parsed)){
            ctx.addIssue({
                message: "Invalid port",
                code: z.ZodIssueCode.invalid_string,
                fatal: true,
                validation: {includes: "number"}
            })

            return z.NEVER
        }

        return parsed;
    })),
    mongoURI: z.string(),
    jwtSecret: z.string(),
    saltRound: z.number(),
    allowedOrigins: z.string().optional().transform((val) => {
        if(!val) return [];
        return val.split(",").map((origin) => origin.trim())
    }),
    smtpPort: z.string().or(z.number()).optional().transform((val, ctx) => {
        if(typeof val === "number") return val;
        if(typeof val === "undefined") return val
        const parsed = parseInt(val, 10)
        if (isNaN(parsed)){
            ctx.addIssue({
                message: "Invalid port",
                code: z.ZodIssueCode.invalid_string,
                validation: {includes: "number"},
                path: ["smtpPort"]
            })
            return z.NEVER
        }
        return parsed
    }),
    smtpHost: z.string(),
    smtpUser: z.string(),
    smtpPass: z.string(),
    nodeEnv: z.string().optional().default("development"),
    smtpSecure: z.string().optional().transform((val) => {
        if(!val) return true;
        return val === "true"
    }),
    serverURL: z.string().optional().default("http://localhost:3001"),
    uploadPath: z.string().optional().default("upload")
})

export type IConfig = z.infer<typeof Config>

const result = Config.safeParse({
    port: process.env.PORT || 3000,
    mongoURI: process.env.MONGO_URI,
    jwtSecret: process.env.SECRET || "secret",
    saltRound: 10,
    allowedOrigins: process.env.ALLOWED_ORIGINS,
    smtpPort: process.env.SMTP_PORT,
    smtpHost: process.env.SMTP_HOST || "",
    smtpUser: process.env.SMTP_USER || "",
    smtpPass: process.env.SMTP_PASS || "",
    nodeEnv: process.env.NODE_ENV,
    smtpSecure: process.env.SMTP_SECURE,
    serverURL: process.env.SERVER_URL,
    uploadPath: process.env.UPLOAD_PATH
})

if(!result.success){
    console.error(result.error.format())
    process.exit(1)
}

const config = result.data

export default config



