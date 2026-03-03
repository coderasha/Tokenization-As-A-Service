variable "project_name" { type = string }

resource "aws_elasticache_replication_group" "redis" {
  replication_group_id       = "${var.project_name}-redis"
  description                = "Redis cache for TAAS"
  node_type                  = "cache.r7g.large"
  num_cache_clusters         = 2
  engine                     = "redis"
  engine_version             = "7.2"
  automatic_failover_enabled = true
  transit_encryption_enabled = true
  at_rest_encryption_enabled = true
}
