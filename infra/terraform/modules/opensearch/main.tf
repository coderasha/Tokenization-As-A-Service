variable "project_name" { type = string }

resource "aws_opensearch_domain" "assets" {
  domain_name    = "${var.project_name}-assets"
  engine_version = "OpenSearch_2.17"

  cluster_config {
    instance_type  = "m7g.large.search"
    instance_count = 3
  }

  ebs_options {
    ebs_enabled = true
    volume_size = 100
  }

  encrypt_at_rest { enabled = true }
  node_to_node_encryption { enabled = true }
  domain_endpoint_options { enforce_https = true }
}
