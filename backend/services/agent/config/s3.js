import "dotenv/config"
import { S3Client} from "@aws-sdk/client-s3";

// works with AWS S3 or any S3-compatible storage (e.g. Garage) -
// STORAGE_* vars take priority, AWS_* are kept as a fallback
export const s3=new S3Client({
    region:process.env.STORAGE_REGION || process.env.AWS_REGION,
    endpoint:process.env.STORAGE_ENDPOINT || undefined,
    forcePathStyle:Boolean(process.env.STORAGE_ENDPOINT),
    credentials:{
        accessKeyId:process.env.STORAGE_ACCESS_KEY || process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey:process.env.STORAGE_SECRET_KEY || process.env.AWS_SECRET_KEY
    }
})

export const bucket=process.env.STORAGE_BUCKET || process.env.AWS_BUCKET_NAME

// Keep Omnexa.ai files under the existing S3 prefix.
export const storageKey=(filename)=>`cortexai/${filename}`
