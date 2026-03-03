terraform {
  required_version = ">= 1.9.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.80"
    }
  }

  cloud {
    organization = "taas"
    workspaces {
      name = "taas-prod"
    }
  }
}

provider "aws" {
  region = var.aws_region
}

module "s3_cloudfront" {
  source                  = "../../modules/s3_cloudfront"
  project_name            = var.project_name
  metadata_retention_days = 2555
}

module "postgres" {
  source       = "../../modules/postgres"
  project_name = var.project_name
}

module "redis" {
  source       = "../../modules/redis"
  project_name = var.project_name
}

module "opensearch" {
  source       = "../../modules/opensearch"
  project_name = var.project_name
}

module "eks" {
  source       = "../../modules/eks"
  project_name = var.project_name
}
