variable "project_name" { type = string }

resource "aws_db_subnet_group" "postgres" {
  name       = "${var.project_name}-postgres-subnet"
  subnet_ids = []
}

resource "aws_db_instance" "primary" {
  identifier              = "${var.project_name}-postgres-primary"
  engine                  = "postgres"
  engine_version          = "17"
  instance_class          = "db.r6g.large"
  allocated_storage       = 200
  db_subnet_group_name    = aws_db_subnet_group.postgres.name
  backup_retention_period = 35
  skip_final_snapshot     = true
  multi_az                = true
}
