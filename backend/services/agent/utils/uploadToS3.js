import { PutObjectCommand } from "@aws-sdk/client-s3"
import { bucket, s3, storageKey } from "../config/s3.js"

export const uploadToS3=async (filename,buffer,contentType)=>{
 await s3.send(
    new PutObjectCommand({
        Bucket:bucket,
        Body:buffer,
        Key:storageKey(filename),
        ContentType:contentType
    })

 )

 return filename
}
