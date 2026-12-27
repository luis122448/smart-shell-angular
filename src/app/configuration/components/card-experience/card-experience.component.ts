import { Component } from '@angular/core';
import { faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons';

interface Role {
  title: string;
  client?: string;
  period: string;
  bullets: string[];
  tags: string[];
}

interface Company {
  name: string;
  logo: string;
  location: string;
  current?: boolean;
  roles: Role[];
}

interface Certification {
  name: string;
  issuer: string;
  date: string;
  code: string;
  verifyUrl?: string;
}

/** Work experience and certifications. Content mirrors the professional portal https://bbg.pe */
@Component({
  selector: 'app-card-experience',
  templateUrl: './card-experience.component.html',
  styleUrls: ['./card-experience.component.scss']
})
export class CardExperienceComponent {
  faArrowUpRightFromSquare = faArrowUpRightFromSquare;

  readonly experience: Company[] = [
    {
      name: 'Stefanini',
      logo: 'assets/images/credits/stefanini-logo.webp',
      location: 'Lima, Peru',
      current: true,
      roles: [
        {
          title: 'Java Developer / DevOps (Azure)',
          client: 'Integratel (Movistar)',
          period: '06/2026 – Present',
          bullets: [
            'CI/CD pipelines with Azure DevOps and Jenkins to DEV, CERT and PROD, with SonarQube, Checkstyle, PMD and SpotBugs quality gates and zero warnings.',
            'Deployment and operation of 3 Java 21 Azure Functions on the Flex Consumption plan, with always-ready instances that remove the Java cold start (from ~6 s to zero).',
            'No credentials in code: Managed Identity, Azure Key Vault references and user-delegation SAS on Blob Storage.',
            'Private networking on Azure: VNet integration, private endpoints, IP restrictions and APIs exposed through Azure API Management.',
            'Orchestration of bulk requests with Azure Data Factory, with the pipeline triggered from the Function.',
            'Spring Boot microservices deployed on Red Hat OpenShift; deployment, operation and rollback runbooks for CERT and PROD.',
          ],
          tags: ['Azure DevOps', 'Jenkins', 'Azure Functions', 'Key Vault', 'Managed Identity', 'API Management', 'SonarQube', 'OpenShift'],
        },
        {
          title: 'DevOps Engineer / Java Developer',
          client: 'BBVA',
          period: '06/2024 – 05/2026',
          bullets: [
            'AWS Lambda functions deployed by reusing the same corporate Jenkins pipeline as the microservices (build, tests, packaging and per-environment promotion).',
            'Java microservices (Spring Boot, Quarkus) deployed on Amazon EKS and promoted across development, certification and production.',
            'Owner of production-release certification: technical and quality review of each deliverable, a checklist of about 30 criteria (SLAs, windows, dependencies, inventory) and traceability in Jira and Helix.',
            'Production deployments within release windows, following the formal change-management procedure.',
            'Alert automation with Python and webhooks to monitor critical paths, reducing the time to detect production failures.',
          ],
          tags: ['Jenkins', 'Amazon EKS', 'AWS Lambda', 'Spring Boot', 'Quarkus', 'Python', 'Jira'],
        },
      ],
    },
    {
      name: 'Grupo TSI',
      logo: 'assets/images/credits/grupo-tsi-logo.webp',
      location: 'Lima, Peru',
      roles: [
        {
          title: 'Head of Systems (DevOps / SRE)',
          period: '05/2022 – 05/2024',
          bullets: [
            'Progressive migration of the ERP pipelines from Jenkins to OCI DevOps Service (build pipelines, OCIR and deployment pipelines to OKE), standardizing 6 production repositories.',
            'Self-hosted GitLab CI platform: 6 runners segregated by environment and architecture (amd64/arm64), Harbor as private registry and pre-receive hooks against secret leaks.',
            'GitLab CI pipelines with multi-architecture builds, publishing to Harbor and mandatory semantic versioning.',
            'GitOps with ArgoCD (PROD and QA instances, 16 AppProjects per ERP domain), with the repository as the source of truth for the cluster.',
            'Led the Docker → Kubernetes migration (OKE + on-premise) and administered the production cluster (6 nodes, 15+ namespaces).',
            'Secrets without static credentials: OCI IAM (Dynamic Groups, Instance Principal), OCI Vault and AWS Secrets Manager with External Secrets Operator, HashiCorp Vault HA; RBAC and cert-manager.',
            'Cross-region OCI migration of Autonomous DB with replication and switchover, reconfiguring wallets and CI/CD pipelines.',
            'Observability with kube-prometheus-stack and alerts segregated by PROD/QA; node provisioning with Ansible.',
          ],
          tags: ['Kubernetes', 'OCI', 'GitLab CI', 'ArgoCD', 'Harbor', 'Vault', 'Prometheus', 'Ansible'],
        },
      ],
    },
  ];

  private readonly verify = 'https://cp.certmetrics.com/amazon/en/public/verify/credential/';

  readonly certifications: Certification[] = [
    { name: 'AWS Certified CloudOps Engineer – Associate', issuer: 'Amazon Web Services', date: 'Oct 2026', code: 'SOA-C03', verifyUrl: this.verify + '8258546eca3a4f00a8bb0def012876c8' },
    { name: 'AWS Certified Solutions Architect – Associate', issuer: 'Amazon Web Services', date: 'Jul 2026', code: 'SAA-C03', verifyUrl: this.verify + '479f868ae9cc475fa80751488f0b5da2' },
    { name: 'AWS Certified Developer – Associate', issuer: 'Amazon Web Services', date: 'Jul 2026', code: 'DVA-C02', verifyUrl: this.verify + 'a0c563b3ff7d40bf9dc575dc6f25e54e' },
    { name: 'AWS Certified Data Engineer – Associate', issuer: 'Amazon Web Services', date: 'Aug 2026', code: 'DEA-C01', verifyUrl: this.verify + '5b9c94193644460ca63a7f74efd7313f' },
    { name: 'AWS Certified Machine Learning Engineer – Associate', issuer: 'Amazon Web Services', date: 'Nov 2026', code: 'MLA-C02', verifyUrl: this.verify + 'f39037cc038a4e0d96fe316ecb092a0b' },
    { name: 'AWS Certified AI Practitioner', issuer: 'Amazon Web Services', date: 'Jul 2026', code: 'AIF-C01', verifyUrl: this.verify + '66d2a7f527e845068bac7dcb22301fe0' },
    { name: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services', date: 'Jul 2026', code: 'CLF-C02', verifyUrl: this.verify + 'f092200f492f4d91a09ee4c905e4c8ec' },
    { name: 'Oracle Cloud Infrastructure 2025 Certified Foundations Associate', issuer: 'Oracle University', date: 'Feb 2026', code: 'ID 103396122OCI25FNDCFA' },
  ];
}
