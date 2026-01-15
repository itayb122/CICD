# 🚀 Jenkins CI/CD Pipeline - My DevOps Journey

<div align="center">

![CI/CD](https://img.shields.io/badge/CI%2FCD-Jenkins-D24939?style=for-the-badge&logo=jenkins&logoColor=white)
![AWS](https://img.shields.io/badge/AWS-EC2%20|%20ECR-FF9900?style=for-the-badge&logo=amazon-aws&logoColor=white)
![Terraform](https://img.shields.io/badge/IaC-Terraform-7B42BC?style=for-the-badge&logo=terraform&logoColor=white)
![Docker](https://img.shields.io/badge/Container-Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)

**A hands-on CI/CD project built by a Junior DevOps Engineer**  
*Learning by doing, failing, and growing* 🌱

[View Demo](#-see-it-in-action) • [Quick Start](#-quick-start) • [Challenges I Faced](#-challenges-i-faced--how-i-solved-them) • [What I Learned](#-what-i-learned)

</div>

---

## 👋 About This Project

Hey! I'm **Itay**, a Junior DevOps Engineer, and this is my flagship project.

This isn't just another tutorial copy-paste. This project represents **real struggles**, **real debugging sessions at 2 AM**, and **real learning**. I built this to understand CI/CD from the ground up - and I'm sharing everything I learned along the way.

> 💡 **Why this project?** Because in interviews, I wanted to show something I truly built and understood, not just deployed from a YouTube tutorial.

---

## 🎬 How It Works

```
╔═══════════════════════════════════════════════════════════════════════════════╗
║                                                                               ║
║                         🎬 THE CI/CD MOVIE                                    ║
║                                                                               ║
╠═══════════════════════════════════════════════════════════════════════════════╣
║                                                                               ║
║  Scene 1: THE PUSH                                                            ║
║  ─────────────────                                                            ║
║                                                                               ║
║    👨‍💻 Developer (me!)                                                         ║
║        │                                                                      ║
║        │  git push                                                            ║
║        ▼                                                                      ║
║    ┌─────────┐                                                                ║
║    │ GitHub  │ ──── "Hey Jenkins, new code!"                                  ║
║    └─────────┘                                                                ║
║                                                                               ║
╠═══════════════════════════════════════════════════════════════════════════════╣
║                                                                               ║
║  Scene 2: JENKINS WAKES UP                                                    ║
║  ─────────────────────────                                                    ║
║                                                                               ║
║    ┌──────────────────────────────────────────────────────────────┐          ║
║    │                      🔧 JENKINS                              │          ║
║    │                                                              │          ║
║    │   📥 Step 1: Pull the code                                   │          ║
║    │        └──→ git clone ...                                    │          ║
║    │                                                              │          ║
║    │   🐳 Step 2: Build Docker image                              │          ║
║    │        └──→ docker build -t myapp .                          │          ║
║    │                                                              │          ║
║    │   📦 Step 3: Push to ECR                                     │          ║
║    │        └──→ docker push to AWS                               │          ║
║    │                                                              │          ║
║    │   🚀 Step 4: Deploy!                                         │          ║
║    │        └──→ docker run on EC2                                │          ║
║    │                                                              │          ║
║    └──────────────────────────────────────────────────────────────┘          ║
║                                                                               ║
╠═══════════════════════════════════════════════════════════════════════════════╣
║                                                                               ║
║  Scene 3: THE RESULT                                                          ║
║  ───────────────────                                                          ║
║                                                                               ║
║         ┌─────────────────────────────────────────┐                          ║
║         │  🌐 http://my-ec2:3000                  │                          ║
║         │  ┌─────────────────────────────────┐   │                          ║
║         │  │                                 │   │                          ║
║         │  │   ✅ DEPLOYED SUCCESSFULLY      │   │                          ║
║         │  │                                 │   │                          ║
║         │  │   Build #42                     │   │                          ║
║         │  │   2 minutes ago                 │   │                          ║
║         │  │                                 │   │                          ║
║         │  │   💬 "Hello from Itay!"         │   │                          ║
║         │  │                                 │   │                          ║
║         │  └─────────────────────────────────┘   │                          ║
║         └─────────────────────────────────────────┘                          ║
║                                                                               ║
║                        🎉 THE END (until next push!)                          ║
║                                                                               ║
╚═══════════════════════════════════════════════════════════════════════════════╝
```

---

## 🔥 Challenges I Faced & How I Solved Them

This is the real stuff. Not the polished tutorial version - the actual problems I hit.

### 😤 Challenge #1: "Permission Denied" - Docker + Jenkins Nightmare

```
╔══════════════════════════════════════════════════════════════════╗
║  JENKINS CONSOLE OUTPUT                                          ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                  ║
║  🔴 ERROR: Got permission denied while trying to connect to      ║
║     the Docker daemon socket at unix:///var/run/docker.sock      ║
║                                                                  ║
║  Me at 11 PM: "But it works when I run it manually!!" 😭        ║
║                                                                  ║
╚══════════════════════════════════════════════════════════════════╝
```

**What was happening:** Jenkins runs as its own user, not as `ec2-user`. That user didn't have Docker permissions.

**My debugging journey:**
1. ❌ Tried `sudo` in Jenkinsfile - doesn't work
2. ❌ Tried `chmod 777 /var/run/docker.sock` - security nightmare
3. ✅ Finally learned about user groups!

**The fix:**
```bash
sudo usermod -aG docker jenkins
sudo systemctl restart jenkins
```

**What I learned:** Linux permissions aren't just `rwx` - user groups are crucial in production environments.

---

### 😤 Challenge #2: ECR Login Keeps Expiring

```
╔══════════════════════════════════════════════════════════════════╗
║                                                                  ║
║  MONDAY:    ✅ Pipeline works perfectly!                         ║
║  TUESDAY:   ✅ Still working!                                    ║
║  WEDNESDAY: 🔴 "no basic auth credentials"                       ║
║                                                                  ║
║  Me: "I didn't change anything!!" 🤔                            ║
║                                                                  ║
╚══════════════════════════════════════════════════════════════════╝
```

**What was happening:** ECR login tokens expire after 12 hours. I was logging in once and expecting it to work forever.

**The fix:** Login to ECR at the START of every pipeline run:
```groovy
stage('🔐 ECR Login') {
    steps {
        sh 'aws ecr get-login-password | docker login ...'
    }
}
```

**What I learned:** Never assume authentication persists. Always refresh credentials in CI/CD.

---

### 😤 Challenge #3: The Terraform State Disaster

```
╔══════════════════════════════════════════════════════════════════╗
║                                                                  ║
║  $ terraform apply                                               ║
║                                                                  ║
║  Error: Resource already exists                                  ║
║                                                                  ║
║  But I ran terraform destroy! WHERE IS IT COMING FROM?! 😱      ║
║                                                                  ║
╚══════════════════════════════════════════════════════════════════╝
```

**What was happening:** I accidentally deleted the `.tfstate` file locally, but resources still existed in AWS.

**My painful learning:**
1. Had to manually delete resources in AWS Console (took 2 hours)
2. Learned about `terraform import`
3. Now I understand why teams use remote state (S3)

**What I learned:** The `.tfstate` file IS your infrastructure's memory. Treat it like gold. In real projects, use remote state storage.

---

### 😤 Challenge #4: "It Works on My Machine" - The Classic

From my **AMOR Jewelry** project - CloudFront cache was showing old files:

```
╔══════════════════════════════════════════════════════════════════╗
║                                                                  ║
║  Me: *Updates website*                                           ║
║  Me: *Checks CloudFront URL*                                     ║
║  CloudFront: *Shows version from 3 days ago*                     ║
║  Me: "BUT I JUST UPLOADED IT!!" 😤                              ║
║                                                                  ║
╚══════════════════════════════════════════════════════════════════╝
```

**The fix I implemented:**
```hcl
resource "null_resource" "invalidate_cache" {
  provisioner "local-exec" {
    command = "aws cloudfront create-invalidation --distribution-id ${ID} --paths /*"
  }
}
```

**What I learned:** CDN caching is powerful but can bite you. Always plan for cache invalidation.

---

### 😤 Challenge #5: Security Group Lockout

From my **Monitoring Stack** project:

```
╔══════════════════════════════════════════════════════════════════╗
║                                                                  ║
║  $ ssh ec2-user@my-instance                                      ║
║  ssh: connect to host X.X.X.X port 22: Connection timed out     ║
║                                                                  ║
║  Me: "Did I just lock myself out of my own server?" 😰          ║
║  Narrator: He did.                                               ║
║                                                                  ║
╚══════════════════════════════════════════════════════════════════╝
```

**What happened:** I was editing Security Group rules and accidentally removed SSH access.

**The fix:** Now I always define Security Groups in Terraform with explicit rules:
```hcl
ingress {
  from_port   = 22
  to_port     = 22
  protocol    = "tcp"
  cidr_blocks = ["0.0.0.0/0"]  # In production, limit this!
  description = "SSH access"
}
```

**What I learned:** Infrastructure as Code prevents "oops" moments. If it's in code, you can track and revert it.

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              ☁️  AWS CLOUD                                  │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│    ┌───────────────────────────────────────────────────────────────────┐   │
│    │                        VPC (Default)                              │   │
│    │                                                                   │   │
│    │   ┌─────────────────────────────────────────────────────────┐    │   │
│    │   │              EC2 Instance (t2.micro)                    │    │   │
│    │   │              ~~~~~~~~~~~~~~~~~~~~~~~~                    │    │   │
│    │   │                                                         │    │   │
│    │   │    ┌─────────────────┐    ┌─────────────────┐          │    │   │
│    │   │    │    Jenkins      │    │   Docker App    │          │    │   │
│    │   │    │    :8080        │    │     :3000       │          │    │   │
│    │   │    │                 │    │                 │          │    │   │
│    │   │    │  ┌───────────┐  │    │  ┌───────────┐  │          │    │   │
│    │   │    │  │ Pipeline  │  │───▶│  │  Node.js  │  │          │    │   │
│    │   │    │  │  Stages   │  │    │  │    App    │  │          │    │   │
│    │   │    │  └───────────┘  │    │  └───────────┘  │          │    │   │
│    │   │    └─────────────────┘    └─────────────────┘          │    │   │
│    │   │              │                     ▲                    │    │   │
│    │   └──────────────│─────────────────────│────────────────────┘    │   │
│    │                  │                     │                         │   │
│    │                  │    docker pull      │                         │   │
│    │                  ▼                     │                         │   │
│    │         ┌─────────────────┐            │                         │   │
│    │         │   Amazon ECR    │────────────┘                         │   │
│    │         │                 │                                      │   │
│    │         │  Docker Images  │                                      │   │
│    │         │  (Private Repo) │                                      │   │
│    │         └─────────────────┘                                      │   │
│    │                  ▲                                               │   │
│    └──────────────────│───────────────────────────────────────────────┘   │
│                       │                                                    │
│            ┌──────────┴──────────┐                                        │
│            │     IAM Role        │                                        │
│            │  (ECR Permissions)  │                                        │
│            └─────────────────────┘                                        │
│                                                                            │
└────────────────────────────────────────────────────────────────────────────┘
                                    │
                    ┌───────────────┼───────────────┐
                    │               │               │
                    ▼               ▼               ▼
              ┌──────────┐   ┌──────────┐   ┌──────────┐
              │  :22     │   │  :8080   │   │  :3000   │
              │   SSH    │   │ Jenkins  │   │   App    │
              └──────────┘   └──────────┘   └──────────┘
                    
              Security Group: Controlled access to specific ports
```

---

## 📁 Project Structure

```
jenkins-cicd-project/
│
├── 📂 terraform/                # Infrastructure as Code
│   ├── main.tf                  # EC2, ECR, IAM, Security Groups
│   ├── variables.tf             # Configurable parameters
│   ├── outputs.tf               # URLs and connection info
│   ├── user-data.sh             # Auto-install Jenkins + Docker
│   └── terraform.tfvars.example # Template for your settings
│
├── 📂 app/                      # The Demo Application
│   ├── server.js                # Node.js server with UI
│   ├── config.js                # 🎨 EDIT THIS TO SEE CHANGES!
│   ├── package.json             # Node.js metadata
│   └── Dockerfile               # Container definition
│
├── Jenkinsfile                  # CI/CD Pipeline definition
├── .gitignore                   # Git ignore rules
└── README.md                    # You are here! 📍
```

---

## 🚀 Quick Start

### What You Need

| Tool | Why | Install |
|------|-----|---------|
| AWS Account | Free Tier works! | [Sign up](https://aws.amazon.com/free/) |
| AWS CLI | Talk to AWS | `brew install awscli` or [docs](https://aws.amazon.com/cli/) |
| Terraform | Build infrastructure | `brew install terraform` or [docs](https://terraform.io) |
| Git | Version control | Already have it? 😉 |

### Step-by-Step

#### 1️⃣ Clone This Repo
```bash
git clone https://github.com/itayb122/jenkins-cicd-demo.git
cd jenkins-cicd-demo
```

#### 2️⃣ Create SSH Key in AWS
Go to **EC2 → Key Pairs → Create Key Pair**
- Name it something like `jenkins-key`
- Download the `.pem` file
- Keep it safe!

#### 3️⃣ Configure Terraform
```bash
cd terraform
cp terraform.tfvars.example terraform.tfvars
```

Edit `terraform.tfvars`:
```hcl
key_name = "jenkins-key"  # Your key name from step 2
```

#### 4️⃣ Deploy! 🚀
```bash
terraform init
terraform plan      # Preview what will be created
terraform apply     # Type 'yes' when prompted
```

Wait ~5 minutes. Terraform will output:
```
jenkins_url = "http://X.X.X.X:8080"
app_url = "http://X.X.X.X:3000"
```

#### 5️⃣ Setup Jenkins

**Get the initial password:**
```bash
ssh -i jenkins-key.pem ec2-user@<YOUR-IP>
sudo cat /var/lib/jenkins/secrets/initialAdminPassword
```

**In your browser:**
1. Go to `http://<YOUR-IP>:8080`
2. Paste the password
3. Install suggested plugins
4. Create admin user
5. Create Pipeline:
   - New Item → Pipeline
   - Name: `cicd-demo`
   - Pipeline → Pipeline script from SCM
   - SCM: Git
   - URL: Your GitHub repo
   - Branch: `*/main`
   - Save → Build Now

#### 6️⃣ See Your App!
```
http://<YOUR-IP>:3000
```

🎉 **Congratulations! You have a working CI/CD pipeline!**

---

## 🎨 Try Making Changes!

The fun part - edit `app/config.js`:

```javascript
module.exports = {
    title: "🎉 My First CI/CD!",
    message: "I built this myself!",
    emoji: "💪",
    primaryColor: "#10b981",  // Try different colors!
}
```

Then:
```bash
git add .
git commit -m "My first change!"
git push
```

Go to Jenkins → Build Now → Watch your change go live! ✨

---

## 🧹 Cleanup (Don't Forget!)

When you're done, remove everything to avoid charges:

```bash
cd terraform
terraform destroy
```

Type `yes` - everything will be deleted. Clean! 🧹

---

## 💡 What I Learned

Building this project taught me:

| Concept | What I Actually Learned |
|---------|------------------------|
| **CI/CD** | It's not magic - it's scripts triggered by events |
| **Docker** | Containers are just isolated processes with their own filesystem |
| **Terraform** | Infrastructure can (and should) be version controlled |
| **AWS IAM** | Permissions are everything. Least privilege matters. |
| **Debugging** | `journalctl`, `docker logs`, and patience are your friends |
| **Git** | Small commits, meaningful messages. Future-me will thank past-me. |

---

## 🤝 For Interviewers

If you're reviewing this for an interview, here's what I want you to know:

1. **I built this to learn, not to impress** - Every line has a reason
2. **I documented my failures** - Because that's where real learning happens
3. **I can explain every component** - Ask me anything about it
4. **I'm a Junior, and I'm okay with that** - I'm here to grow

---

## 📬 Contact Me

**Itay Benhamou**

- 💼 [LinkedIn](https://www.linkedin.com/in/itay-benhamou-3194501b8)
- 🐙 [GitHub](https://github.com/itayb122)
- 📧 itayb222@gmail.com

---

<div align="center">

**Thanks for reading!** ⭐

*Built with mass coffee ☕, mass mistakes, and mass learning*

</div>
