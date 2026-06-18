aws s3 mb s3://data-bucket
aws s3 cp /app/s3/data-bucket s3://data-bucket/ --recursive

aws s3 mb s3://static-bucket
aws s3 cp /app/s3/static-bucket s3://static-bucket/ --recursive
aws s3api put-bucket-policy \
    --bucket static-bucket \
    --policy file:///app/s3/static-bucket-policy.json

echo "[[Buckets]]"
aws s3 ls

echo "[data-bucket]"
aws s3 ls s3://data-bucket

echo "[static-bucket]"
aws s3 ls s3://static-bucket
