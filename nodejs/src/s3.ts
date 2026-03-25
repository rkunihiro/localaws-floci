import { S3 } from "@aws-sdk/client-s3";

const s3Client = new S3({
    region: process.env["AWS_REGION"] || process.env["AWS_DEFAULT_REGION"] || "us-east-1",
    forcePathStyle: true,
});

const listBucketOutput = await s3Client.listBuckets();
const bucketNames = listBucketOutput.Buckets?.map((bucket) => bucket.Name);
console.log({ buckets: bucketNames });

const getObjectOutput = await s3Client.getObject({
    Bucket: "data-bucket",
    Key: "hello.json",
});
const data = await getObjectOutput.Body?.transformToString();
console.log({ "hello.json": data });
