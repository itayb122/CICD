# ============================================
# VARIABLES
# ============================================

variable "aws_region" {
  description = "AWS region to deploy resources"
  type        = string
  default     = "eu-central-1"  # Frankfurt - קרוב לישראל
}

variable "project_name" {
  description = "Name of the project (used for naming resources)"
  type        = string
  default     = "itay-cicd-demo"
}

variable "instance_type" {
  description = "EC2 instance type"
  type        = string
  default     = "t2.micro"  # Free tier eligible!
}

variable "key_name" {
  description = "Name of the SSH key pair (must exist in AWS)"
  type        = string
  # אין ברירת מחדל - חייבים לספק!
}
