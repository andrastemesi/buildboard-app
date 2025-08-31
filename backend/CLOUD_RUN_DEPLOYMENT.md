# Cloud Run Deployment Guide

## Prerequisites
1. Install and configure Google Cloud CLI
2. Authenticate with your Google Cloud account
3. Set your project: `gcloud config set project buildboard-469620`

## Deployment Steps

### 1. Set up GCP Resources
```bash
./setup-gcp-resources.sh
```

This script will:
- Enable required APIs (Cloud Run, Cloud Build, Secret Manager, Cloud SQL)
- Create service account with necessary permissions
- Create secrets for environment variables

### 2. Update Redis Configuration
You need to update the Redis URL secret with your actual Redis instance:

```bash
# For GCP Memory Store Redis
echo -n "redis://YOUR_REDIS_IP:6379" | \
  gcloud secrets versions add redis-url --data-file=- --project=buildboard-469620

# For Redis with authentication
echo -n "redis://username:password@host:port" | \
  gcloud secrets versions add redis-url --data-file=- --project=buildboard-469620
```

### 3. Update Database URL for Cloud SQL
Update the database URL to use Cloud SQL proxy connection:

```bash
echo -n "postgresql://username:password@localhost:5432/database?host=/cloudsql/buildboard-469620:us-central1:buildboard-db" | \
  gcloud secrets versions add database-url --data-file=- --project=buildboard-469620
```

### 4. Deploy to Cloud Run
```bash
./deploy.sh
```

## Environment Variables Configuration

### Required Environment Variables:
- `PORT`: Automatically set by Cloud Run (8080)
- `DATABASE_URL`: Cloud SQL connection string (stored in Secret Manager)
- `JWT_SECRET`: JWT signing secret (stored in Secret Manager)
- `REDIS_URL`: Redis connection string (stored in Secret Manager)
- `GCS_BUCKET_NAME`: buildboard-build-images
- `GOOGLE_CLOUD_PROJECT_ID`: buildboard-469620
- `GOOGLE_APPLICATION_CREDENTIALS`: /app/credentials/service-account-key.json

### Email Configuration (stored in Secret Manager):
- `SMTP_HOST`: smtp.gmail.com
- `SMTP_PORT`: 587
- `SMTP_USER`: Your Gmail address
- `SMTP_PASS`: Gmail app password
- `SMTP_FROM`: Display name and email

## Service Account Permissions

The service account `buildboard-backend-sa` has the following roles:
- `roles/cloudsql.client`: Connect to Cloud SQL
- `roles/storage.objectAdmin`: Access GCS bucket
- `roles/secretmanager.secretAccessor`: Access secrets

## Troubleshooting

### Common Issues:

1. **Cloud SQL Connection Issues**
   - Ensure Cloud SQL Admin API is enabled
   - Verify the Cloud SQL instance connection name
   - Check that the service account has `cloudsql.client` role

2. **Redis Connection Issues**
   - For Memory Store Redis, ensure VPC connector is configured
   - Update the Redis URL in Secret Manager

3. **GCS Access Issues**
   - Verify the service account key is properly mounted
   - Check bucket permissions

4. **Build Issues**
   - Ensure Docker is authenticated with GCR: `gcloud auth configure-docker`
   - Check that Cloud Build API is enabled

### Useful Commands:

```bash
# View service logs
gcloud run services logs read buildboard-backend --region=us-central1

# Update environment variables
gcloud run services update buildboard-backend \
  --region=us-central1 \
  --set-env-vars="NEW_VAR=value"

# Update secrets
echo -n "new_secret_value" | \
  gcloud secrets versions add secret-name --data-file=-

# View service details
gcloud run services describe buildboard-backend --region=us-central1
```

## Security Notes

- All sensitive data is stored in Google Secret Manager
- The container runs as a non-root user
- The service account follows the principle of least privilege
- Secrets are automatically rotated when needed

## Next Steps

After successful deployment:
1. Update your frontend to point to the new Cloud Run URL
2. Test all endpoints to ensure proper functionality
3. Set up monitoring and alerting
4. Configure custom domain if needed