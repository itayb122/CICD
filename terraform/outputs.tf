# ============================================
# OUTPUTS
# ============================================

output "jenkins_url" {
  description = "URL to access Jenkins"
  value       = "http://${aws_instance.jenkins.public_ip}:8080"
}

output "app_url" {
  description = "URL to access the deployed application"
  value       = "http://${aws_instance.jenkins.public_ip}:3000"
}

output "jenkins_server_ip" {
  description = "Public IP of Jenkins server"
  value       = aws_instance.jenkins.public_ip
}

output "ecr_repository_url" {
  description = "ECR repository URL"
  value       = aws_ecr_repository.app.repository_url
}

output "ssh_command" {
  description = "SSH command to connect to Jenkins server"
  value       = "ssh -i <your-key.pem> ec2-user@${aws_instance.jenkins.public_ip}"
}

output "jenkins_initial_password_command" {
  description = "Command to get Jenkins initial admin password"
  value       = "ssh -i <your-key.pem> ec2-user@${aws_instance.jenkins.public_ip} 'sudo cat /var/lib/jenkins/secrets/initialAdminPassword'"
}
