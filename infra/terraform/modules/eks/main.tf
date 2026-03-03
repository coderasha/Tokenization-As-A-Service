variable "project_name" { type = string }

resource "aws_eks_cluster" "main" {
  name     = "${var.project_name}-eks"
  role_arn = "arn:aws:iam::123456789012:role/taas-eks-cluster-role"
  version  = "1.28"

  vpc_config {
    subnet_ids = []
  }
}
