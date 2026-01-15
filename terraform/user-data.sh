#!/bin/bash
# ============================================
# Jenkins + Docker Installation Script
# This runs automatically when EC2 starts
# ============================================

set -e

# Log everything
exec > >(tee /var/log/user-data.log) 2>&1
echo "Starting installation at $(date)"

# Variables from Terraform
AWS_REGION="${aws_region}"
ECR_REPO_URL="${ecr_repo_url}"
PROJECT_NAME="${project_name}"

# ============================================
# SYSTEM UPDATE
# ============================================
echo ">>> Updating system packages..."
dnf update -y

# ============================================
# INSTALL DOCKER
# ============================================
echo ">>> Installing Docker..."
dnf install -y docker
systemctl start docker
systemctl enable docker

# ============================================
# INSTALL GIT
# ============================================
echo ">>> Installing Git..."
dnf install -y git

# ============================================
# INSTALL JENKINS
# ============================================
echo ">>> Installing Jenkins..."

# Add Jenkins repo
wget -O /etc/yum.repos.d/jenkins.repo https://pkg.jenkins.io/redhat-stable/jenkins.repo
rpm --import https://pkg.jenkins.io/redhat-stable/jenkins.io-2023.key

# Install Java (required for Jenkins)
dnf install -y java-17-amazon-corretto

# Install Jenkins
dnf install -y jenkins

# Start Jenkins
systemctl start jenkins
systemctl enable jenkins

# ============================================
# CONFIGURE PERMISSIONS
# ============================================
echo ">>> Configuring permissions..."

# Add jenkins user to docker group
usermod -aG docker jenkins

# Add ec2-user to docker group
usermod -aG docker ec2-user

# Restart Jenkins to apply docker group
systemctl restart jenkins

# ============================================
# INSTALL AWS CLI v2
# ============================================
echo ">>> Installing AWS CLI v2..."
curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o "awscliv2.zip"
dnf install -y unzip
unzip awscliv2.zip
./aws/install
rm -rf aws awscliv2.zip

# ============================================
# CREATE DEPLOYMENT SCRIPT
# ============================================
echo ">>> Creating deployment script..."

cat > /home/ec2-user/deploy.sh << 'DEPLOY_SCRIPT'
#!/bin/bash
# Deployment script - called by Jenkins

AWS_REGION="${AWS_REGION}"
ECR_REPO_URL="${ECR_REPO_URL}"
PROJECT_NAME="${PROJECT_NAME}"

# Login to ECR
aws ecr get-login-password --region $AWS_REGION | docker login --username AWS --password-stdin $ECR_REPO_URL

# Stop and remove old container
docker stop $PROJECT_NAME 2>/dev/null || true
docker rm $PROJECT_NAME 2>/dev/null || true

# Pull latest image
docker pull $ECR_REPO_URL:latest

# Run new container
docker run -d \
  --name $PROJECT_NAME \
  --restart unless-stopped \
  -p 3000:3000 \
  -e BUILD_NUMBER="$BUILD_NUMBER" \
  -e BUILD_TIMESTAMP="$(date '+%Y-%m-%d %H:%M:%S')" \
  $ECR_REPO_URL:latest

echo "Deployment complete!"
DEPLOY_SCRIPT

# Replace variables in deploy script
sed -i "s|\${AWS_REGION}|$AWS_REGION|g" /home/ec2-user/deploy.sh
sed -i "s|\${ECR_REPO_URL}|$ECR_REPO_URL|g" /home/ec2-user/deploy.sh
sed -i "s|\${PROJECT_NAME}|$PROJECT_NAME|g" /home/ec2-user/deploy.sh

chmod +x /home/ec2-user/deploy.sh
chown ec2-user:ec2-user /home/ec2-user/deploy.sh

# ============================================
# SAVE CONFIG FOR JENKINS
# ============================================
echo ">>> Saving configuration..."

cat > /home/ec2-user/jenkins-config.txt << EOF
AWS_REGION=$AWS_REGION
ECR_REPO_URL=$ECR_REPO_URL
PROJECT_NAME=$PROJECT_NAME
EOF

chown ec2-user:ec2-user /home/ec2-user/jenkins-config.txt

# ============================================
# DONE
# ============================================
echo ">>> Installation complete at $(date)"
echo ">>> Jenkins URL: http://$(curl -s http://169.254.169.254/latest/meta-data/public-ipv4):8080"
echo ">>> App URL will be: http://$(curl -s http://169.254.169.254/latest/meta-data/public-ipv4):3000"
