#!/bin/bash

# Cloud Run Deployment Script for Buildboard Backend
set -e

# Configuration
PROJECT_ID="buildboard-469620"
SERVICE_NAME="buildboard-backend"
REGION="us-central1"
IMAGE_NAME="gcr.io/$PROJECT_ID/$SERVICE_NAME"

echo "🚀 Starting Cloud Run deployment for $SERVICE_NAME..."

# Step 1: Build and push Docker image
echo "📦 Building Docker image..."
docker build -t $IMAGE_NAME:latest .

echo "📤 Pushing image to Google Container Registry..."
docker push $IMAGE_NAME:latest

# Step 2: Deploy to Cloud Run
echo "☁️  Deploying to Cloud Run..."
gcloud run deploy $SERVICE_NAME \
  --image $IMAGE_NAME:latest \
  --platform managed \
  --region $REGION \
  --project $PROJECT_ID \
  --allow-unauthenticated \
  --memory 1Gi \
  --cpu 1 \
  --max-instances 100 \
  --min-instances 0 \
  --set-env-vars "GCS_BUCKET_NAME=buildboard-build-images,GOOGLE_CLOUD_PROJECT_ID=$PROJECT_ID,GOOGLE_APPLICATION_CREDENTIALS=/app/credentials/service-account-key.json" \
  --set-secrets "DATABASE_URL=database-url:latest,JWT_SECRET=jwt-secret:latest,SMTP_HOST=smtp-host:latest,SMTP_PORT=smtp-port:latest,SMTP_USER=smtp-user:latest,SMTP_PASS=smtp-pass:latest,SMTP_FROM=smtp-from:latest,REDIS_URL=redis-url:latest,/app/credentials/service-account-key.json=service-account-key:latest" \
  --add-cloudsql-instances "$PROJECT_ID:$REGION:buildboard-db" \
  --service-account "buildboard-backend-sa@$PROJECT_ID.iam.gserviceaccount.com"

echo "✅ Deployment completed!"

# Get the service URL
SERVICE_URL=$(gcloud run services describe $SERVICE_NAME --platform managed --region $REGION --format 'value(status.url)')
echo "🌐 Service available at: $SERVICE_URL"