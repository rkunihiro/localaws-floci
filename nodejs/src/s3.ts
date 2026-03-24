import { S3 } from "@aws-sdk/client-s3";

const s3Client = new S3({
    region: process.env["AWS_REGION"] || process.env["AWS_DEFAULT_REGION"] || "us-east-1",
});

const listBucketOutput = await s3Client.listBuckets();

const bucketNames = listBucketOutput.Buckets?.map((bucket) => bucket.Name);

console.log("bucketNames:", bucketNames);
