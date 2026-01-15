// ============================================
// Jenkins Pipeline for CI/CD Demo
// Author: Itay Benhamou
// ============================================

pipeline {
    agent any

    environment {
        AWS_REGION = 'eu-central-1'
        ECR_REPO = 'itay-cicd-demo'
        AWS_ACCOUNT_ID = sh(script: 'aws sts get-caller-identity --query Account --output text', returnStdout: true).trim()
        ECR_REPO_URL = "${AWS_ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com/${ECR_REPO}"
        IMAGE_TAG = "${BUILD_NUMBER}"
    }

    stages {
        stage('📥 Checkout') {
            steps {
                echo '📥 Checking out source code...'
                checkout scm
            }
        }

        stage('🔐 ECR Login') {
            steps {
                echo '🔐 Logging into Amazon ECR...'
                sh '''
                    aws ecr get-login-password --region ${AWS_REGION} | \
                    docker login --username AWS --password-stdin ${ECR_REPO_URL}
                '''
            }
        }

        stage('🐳 Build Docker Image') {
            steps {
                echo '🐳 Building Docker image...'
                dir('app') {
                    sh '''
                        docker build -t ${ECR_REPO}:${IMAGE_TAG} .
                        docker tag ${ECR_REPO}:${IMAGE_TAG} ${ECR_REPO_URL}:${IMAGE_TAG}
                        docker tag ${ECR_REPO}:${IMAGE_TAG} ${ECR_REPO_URL}:latest
                    '''
                }
            }
        }

        stage('📦 Push to ECR') {
            steps {
                echo '📦 Pushing image to ECR...'
                sh '''
                    docker push ${ECR_REPO_URL}:${IMAGE_TAG}
                    docker push ${ECR_REPO_URL}:latest
                '''
            }
        }

        stage('🚀 Deploy') {
            steps {
                echo '🚀 Deploying application...'
                sh '''
                    # Stop and remove old container
                    docker stop ${ECR_REPO} 2>/dev/null || true
                    docker rm ${ECR_REPO} 2>/dev/null || true

                    # Run new container
                    docker run -d \
                        --name ${ECR_REPO} \
                        --restart unless-stopped \
                        -p 3000:3000 \
                        -e BUILD_NUMBER="${BUILD_NUMBER}" \
                        -e BUILD_TIMESTAMP="$(date '+%Y-%m-%d %H:%M:%S')" \
                        ${ECR_REPO_URL}:latest
                '''
            }
        }

        stage('✅ Health Check') {
            steps {
                echo '✅ Running health check...'
                sh '''
                    sleep 5
                    curl -f http://localhost:3000/health || exit 1
                    echo "Application is healthy!"
                '''
            }
        }
    }

    post {
        success {
            echo '''
            ╔════════════════════════════════════════════╗
            ║     ✅ PIPELINE COMPLETED SUCCESSFULLY     ║
            ╠════════════════════════════════════════════╣
            ║  Build #${BUILD_NUMBER} deployed!          ║
            ║  Check your app at http://<EC2-IP>:3000    ║
            ╚════════════════════════════════════════════╝
            '''
        }
        failure {
            echo '''
            ╔════════════════════════════════════════════╗
            ║     ❌ PIPELINE FAILED                     ║
            ╠════════════════════════════════════════════╣
            ║  Check the logs for details                ║
            ╚════════════════════════════════════════════╝
            '''
        }
        always {
            // Cleanup old images
            sh 'docker image prune -f 2>/dev/null || true'
        }
    }
}
