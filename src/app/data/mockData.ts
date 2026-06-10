export type RGYStatus = "Red" | "Green" | "Yellow" | "NA";

export interface Milestone {
  id: string;
  name: string;
  dueDate: string;
  completionDate?: string;
  paymentAmount: number;
  status: "Pending" | "Completed" | "Overdue";
  invoiced: boolean;
  invoiceRef?: string;
}

export interface SOW {
  id: string;
  sowNumber: string;
  title: string;
  startDate: string;
  endDate: string;
  contractValue: number;
  scope: string;
  uploadDate: string;
  fileName?: string;
  milestones: Milestone[];
}

export interface Invoice {
  id: string;
  milestoneId: string;
  milestoneName: string;
  invoiceNumber: string;
  invoiceDate: string;
  amount: number;
  status: "Yes" | "No" | "Pending";
  reason?: string;
  dueDate: string;
}

export interface Risk {
  id: string;
  description: string;
  impact: "High" | "Medium" | "Low";
  mitigation: string;
  owner: string;
  status: "Open" | "Closed" | "Mitigated";
  raisedDate: string;
}

export interface ActionItem {
  id: string;
  description: string;
  owner: string;
  dueDate: string;
  status: "Open" | "Closed" | "In Progress";
  priority: "High" | "Medium" | "Low";
}

export interface ReviewComment {
  id: string;
  date: string;
  reviewer: string;
  comment: string;
  type: "General" | "Risk" | "Action" | "Financial";
}

export interface Project {
  id: string;
  projectId: string;
  sowId: string;
  name: string;
  client: string;
  projectManager: string;
  deliveryManager: string;
  startDate: string;
  endDate: string;
  status: "Active" | "On Hold" | "Completed" | "At Risk";
  description: string;
  technology: string[];
  plannedRevenue: number;
  actualRevenue: number;
  plannedEBITDA: number;
  actualEBITDA: number;
  contractStatus: RGYStatus;
  scheduleStatus: RGYStatus;
  scopeStatus: RGYStatus;
  redFlagged: boolean;
  redFlagReason?: string;
  sows: SOW[];
  invoices: Invoice[];
  risks: Risk[];
  actionItems: ActionItem[];
  reviewComments: ReviewComment[];
  lastReviewDate: string;
  nextReviewDate: string;
  statusReports: { id: string; date: string; fileName: string; uploadedBy: string }[];
}

export const mockProjects: Project[] = [
  {
    id: "1",
    projectId: "PRJ-2024-001",
    sowId: "SOW-2024-001",
    name: "ERP Digital Transformation",
    client: "GlobalTech Industries",
    projectManager: "Ravi Sharma",
    deliveryManager: "Priya Menon",
    startDate: "2024-01-15",
    endDate: "2024-12-31",
    status: "Active",
    description: "End-to-end ERP implementation including finance, HR, and supply chain modules.",
    technology: ["SAP S/4HANA", "React", "Node.js"],
    plannedRevenue: 5000000,
    actualRevenue: 3200000,
    plannedEBITDA: 1500000,
    actualEBITDA: 960000,
    contractStatus: "Green",
    scheduleStatus: "Yellow",
    scopeStatus: "Green",
    redFlagged: false,
    lastReviewDate: "2024-05-15",
    nextReviewDate: "2024-06-15",
    statusReports: [
      { id: "sr1", date: "2024-05-15", fileName: "Status_May2024.pdf", uploadedBy: "Ravi Sharma" },
      { id: "sr2", date: "2024-04-15", fileName: "Status_Apr2024.pdf", uploadedBy: "Ravi Sharma" },
    ],
    sows: [
      {
        id: "sow1",
        sowNumber: "SOW-2024-001",
        title: "Phase 1 - Finance Module",
        startDate: "2024-01-15",
        endDate: "2024-06-30",
        contractValue: 2500000,
        scope: "Implementation of SAP Finance module including GL, AP, AR, and Fixed Assets.",
        uploadDate: "2024-01-10",
        fileName: "SOW_Finance_Phase1.pdf",
        milestones: [
          { id: "m1", name: "Kickoff & Blueprint", dueDate: "2024-02-15", completionDate: "2024-02-14", paymentAmount: 500000, status: "Completed", invoiced: true, invoiceRef: "INV-001" },
          { id: "m2", name: "Design & Configuration", dueDate: "2024-03-31", completionDate: "2024-04-05", paymentAmount: 750000, status: "Completed", invoiced: true, invoiceRef: "INV-002" },
          { id: "m3", name: "Testing & UAT", dueDate: "2024-05-31", paymentAmount: 750000, status: "Pending", invoiced: false },
          { id: "m4", name: "Go-Live & Stabilization", dueDate: "2024-06-30", paymentAmount: 500000, status: "Pending", invoiced: false },
        ],
      },
      {
        id: "sow2",
        sowNumber: "SOW-2024-001B",
        title: "Phase 2 - HR Module",
        startDate: "2024-07-01",
        endDate: "2024-12-31",
        contractValue: 2500000,
        scope: "Implementation of SAP HR module including Payroll, Time Management, and Personnel Administration.",
        uploadDate: "2024-06-01",
        fileName: "SOW_HR_Phase2.pdf",
        milestones: [
          { id: "m5", name: "HR Blueprint", dueDate: "2024-07-31", paymentAmount: 600000, status: "Pending", invoiced: false },
          { id: "m6", name: "Configuration & Integration", dueDate: "2024-09-30", paymentAmount: 900000, status: "Pending", invoiced: false },
          { id: "m7", name: "Parallel Run", dueDate: "2024-11-30", paymentAmount: 600000, status: "Pending", invoiced: false },
          { id: "m8", name: "HR Go-Live", dueDate: "2024-12-31", paymentAmount: 400000, status: "Pending", invoiced: false },
        ],
      },
    ],
    invoices: [
      { id: "inv1", milestoneId: "m1", milestoneName: "Kickoff & Blueprint", invoiceNumber: "INV-001", invoiceDate: "2024-02-20", amount: 500000, status: "Yes", dueDate: "2024-03-20" },
      { id: "inv2", milestoneId: "m2", milestoneName: "Design & Configuration", invoiceNumber: "INV-002", invoiceDate: "2024-04-10", amount: 750000, status: "Yes", dueDate: "2024-05-10" },
      { id: "inv3", milestoneId: "m3", milestoneName: "Testing & UAT", invoiceNumber: "INV-003", invoiceDate: "2024-06-01", amount: 750000, status: "No", reason: "UAT still in progress, client sign-off pending", dueDate: "2024-07-01" },
    ],
    risks: [
      { id: "r1", description: "Resource unavailability during peak testing phase", impact: "High", mitigation: "Identify backup resources and create knowledge transfer plan", owner: "Ravi Sharma", status: "Open", raisedDate: "2024-03-01" },
      { id: "r2", description: "Client data migration delays", impact: "Medium", mitigation: "Parallel data cleansing activity initiated", owner: "Priya Menon", status: "Mitigated", raisedDate: "2024-02-15" },
    ],
    actionItems: [
      { id: "a1", description: "Complete UAT sign-off documentation", owner: "Ravi Sharma", dueDate: "2024-06-10", status: "In Progress", priority: "High" },
      { id: "a2", description: "Finalize cutover plan", owner: "Priya Menon", dueDate: "2024-06-15", status: "Open", priority: "High" },
    ],
    reviewComments: [
      { id: "rc1", date: "2024-05-15", reviewer: "Anand Kumar", comment: "Project on track but UAT timeline needs close monitoring.", type: "General" },
      { id: "rc2", date: "2024-04-15", reviewer: "Sunita Rao", comment: "Finance module configuration quality looks good. Recommend additional security testing.", type: "Risk" },
    ],
  },
  {
    id: "2",
    projectId: "PRJ-2024-002",
    sowId: "SOW-2024-002",
    name: "Cloud Migration - Phase 1",
    client: "RetailMax Corp",
    projectManager: "Amit Verma",
    deliveryManager: "Kavita Singh",
    startDate: "2024-03-01",
    endDate: "2024-09-30",
    status: "At Risk",
    description: "Migration of on-premise infrastructure to AWS cloud including 45 applications.",
    technology: ["AWS", "Terraform", "Docker", "Kubernetes"],
    plannedRevenue: 3000000,
    actualRevenue: 900000,
    plannedEBITDA: 900000,
    actualEBITDA: 180000,
    contractStatus: "Yellow",
    scheduleStatus: "Red",
    scopeStatus: "Yellow",
    redFlagged: true,
    redFlagReason: "Schedule is 6 weeks behind. Resource crunch and unexpected legacy dependencies discovered.",
    lastReviewDate: "2024-05-20",
    nextReviewDate: "2024-05-27",
    statusReports: [
      { id: "sr3", date: "2024-05-20", fileName: "CloudMigration_Status_May.pdf", uploadedBy: "Amit Verma" },
    ],
    sows: [
      {
        id: "sow3",
        sowNumber: "SOW-2024-002",
        title: "Cloud Migration SOW",
        startDate: "2024-03-01",
        endDate: "2024-09-30",
        contractValue: 3000000,
        scope: "Lift and shift of 45 applications to AWS, network redesign, and security hardening.",
        uploadDate: "2024-02-25",
        fileName: "SOW_CloudMigration.pdf",
        milestones: [
          { id: "m9", name: "Assessment & Architecture", dueDate: "2024-03-31", completionDate: "2024-04-10", paymentAmount: 400000, status: "Completed", invoiced: true, invoiceRef: "INV-004" },
          { id: "m10", name: "Wave 1 Migration (10 apps)", dueDate: "2024-05-31", paymentAmount: 700000, status: "Overdue", invoiced: false },
          { id: "m11", name: "Wave 2 Migration (20 apps)", dueDate: "2024-07-31", paymentAmount: 900000, status: "Pending", invoiced: false },
          { id: "m12", name: "Wave 3 Migration (15 apps)", dueDate: "2024-09-15", paymentAmount: 700000, status: "Pending", invoiced: false },
          { id: "m13", name: "Final Handover", dueDate: "2024-09-30", paymentAmount: 300000, status: "Pending", invoiced: false },
        ],
      },
    ],
    invoices: [
      { id: "inv4", milestoneId: "m9", milestoneName: "Assessment & Architecture", invoiceNumber: "INV-004", invoiceDate: "2024-04-15", amount: 400000, status: "Yes", dueDate: "2024-05-15" },
      { id: "inv5", milestoneId: "m10", milestoneName: "Wave 1 Migration", invoiceNumber: "INV-005", invoiceDate: "2024-06-01", amount: 700000, status: "No", reason: "Milestone not completed. Wave 1 migration delayed by 6 weeks.", dueDate: "2024-07-01" },
    ],
    risks: [
      { id: "r3", description: "Legacy application compatibility issues with cloud platform", impact: "High", mitigation: "Engage vendor support and consider re-platforming for 5 critical apps", owner: "Amit Verma", status: "Open", raisedDate: "2024-04-01" },
      { id: "r4", description: "Client IT team bandwidth constraints", impact: "High", mitigation: "Escalate to client steering committee for resource allocation", owner: "Kavita Singh", status: "Open", raisedDate: "2024-04-15" },
    ],
    actionItems: [
      { id: "a3", description: "Present revised schedule to client steering committee", owner: "Kavita Singh", dueDate: "2024-05-28", status: "Open", priority: "High" },
      { id: "a4", description: "Complete dependency mapping for remaining 35 apps", owner: "Amit Verma", dueDate: "2024-06-05", status: "In Progress", priority: "High" },
    ],
    reviewComments: [
      { id: "rc3", date: "2024-05-20", reviewer: "Director PMO", comment: "Immediate management attention required. Schedule recovery plan must be submitted by EOW.", type: "Risk" },
    ],
  },
  {
    id: "3",
    projectId: "PRJ-2024-003",
    sowId: "SOW-2024-003",
    name: "Data Analytics Platform",
    client: "FinServ Solutions",
    projectManager: "Deepa Nair",
    deliveryManager: "Rahul Gupta",
    startDate: "2024-02-01",
    endDate: "2024-07-31",
    status: "Active",
    description: "Build a real-time analytics platform for financial data with ML-based insights.",
    technology: ["Python", "Spark", "Tableau", "AWS Redshift", "React"],
    plannedRevenue: 2000000,
    actualRevenue: 1400000,
    plannedEBITDA: 600000,
    actualEBITDA: 490000,
    contractStatus: "Green",
    scheduleStatus: "Green",
    scopeStatus: "Green",
    redFlagged: false,
    lastReviewDate: "2024-05-18",
    nextReviewDate: "2024-06-18",
    statusReports: [
      { id: "sr4", date: "2024-05-18", fileName: "Analytics_May2024.pdf", uploadedBy: "Deepa Nair" },
    ],
    sows: [
      {
        id: "sow4",
        sowNumber: "SOW-2024-003",
        title: "Analytics Platform Development",
        startDate: "2024-02-01",
        endDate: "2024-07-31",
        contractValue: 2000000,
        scope: "Design, develop, and deploy a real-time financial analytics platform with 15 dashboards and ML models.",
        uploadDate: "2024-01-28",
        fileName: "SOW_AnalyticsPlatform.pdf",
        milestones: [
          { id: "m14", name: "Architecture & Setup", dueDate: "2024-02-29", completionDate: "2024-02-28", paymentAmount: 300000, status: "Completed", invoiced: true, invoiceRef: "INV-006" },
          { id: "m15", name: "Data Pipeline Development", dueDate: "2024-04-30", completionDate: "2024-04-28", paymentAmount: 500000, status: "Completed", invoiced: true, invoiceRef: "INV-007" },
          { id: "m16", name: "Dashboard & Visualization", dueDate: "2024-06-30", paymentAmount: 700000, status: "Pending", invoiced: false },
          { id: "m17", name: "ML Models & UAT", dueDate: "2024-07-31", paymentAmount: 500000, status: "Pending", invoiced: false },
        ],
      },
    ],
    invoices: [
      { id: "inv6", milestoneId: "m14", milestoneName: "Architecture & Setup", invoiceNumber: "INV-006", invoiceDate: "2024-03-05", amount: 300000, status: "Yes", dueDate: "2024-04-05" },
      { id: "inv7", milestoneId: "m15", milestoneName: "Data Pipeline Development", invoiceNumber: "INV-007", invoiceDate: "2024-05-05", amount: 500000, status: "Yes", dueDate: "2024-06-05" },
    ],
    risks: [
      { id: "r5", description: "Data quality issues in source systems", impact: "Medium", mitigation: "Data profiling and cleansing workstream added to project plan", owner: "Deepa Nair", status: "Mitigated", raisedDate: "2024-02-20" },
    ],
    actionItems: [
      { id: "a5", description: "Finalize dashboard wireframes with client", owner: "Deepa Nair", dueDate: "2024-06-07", status: "In Progress", priority: "Medium" },
    ],
    reviewComments: [
      { id: "rc4", date: "2024-05-18", reviewer: "Rahul Gupta", comment: "Project progressing well. All milestones on track. Client satisfaction is high.", type: "General" },
    ],
  },
  {
    id: "4",
    projectId: "PRJ-2024-004",
    sowId: "SOW-2024-004",
    name: "Cybersecurity Assessment",
    client: "MedTech Innovations",
    projectManager: "Sanjay Patel",
    deliveryManager: "Meera Krishnan",
    startDate: "2024-04-01",
    endDate: "2024-06-30",
    status: "Active",
    description: "Comprehensive cybersecurity assessment including penetration testing and compliance audit.",
    technology: ["Kali Linux", "Nessus", "Splunk", "ISO 27001"],
    plannedRevenue: 800000,
    actualRevenue: 400000,
    plannedEBITDA: 320000,
    actualEBITDA: 160000,
    contractStatus: "Green",
    scheduleStatus: "Yellow",
    scopeStatus: "Red",
    redFlagged: true,
    redFlagReason: "Scope creep detected. Client requesting additional compliance modules beyond original SOW.",
    lastReviewDate: "2024-05-22",
    nextReviewDate: "2024-05-29",
    statusReports: [],
    sows: [
      {
        id: "sow5",
        sowNumber: "SOW-2024-004",
        title: "Cybersecurity Assessment & Audit",
        startDate: "2024-04-01",
        endDate: "2024-06-30",
        contractValue: 800000,
        scope: "Penetration testing, vulnerability assessment, and ISO 27001 gap analysis.",
        uploadDate: "2024-03-28",
        fileName: "SOW_CyberAssessment.pdf",
        milestones: [
          { id: "m18", name: "Scoping & Planning", dueDate: "2024-04-15", completionDate: "2024-04-15", paymentAmount: 150000, status: "Completed", invoiced: true, invoiceRef: "INV-008" },
          { id: "m19", name: "Penetration Testing", dueDate: "2024-05-15", paymentAmount: 300000, status: "Overdue", invoiced: false },
          { id: "m20", name: "Audit Report & Recommendations", dueDate: "2024-06-30", paymentAmount: 350000, status: "Pending", invoiced: false },
        ],
      },
    ],
    invoices: [
      { id: "inv8", milestoneId: "m18", milestoneName: "Scoping & Planning", invoiceNumber: "INV-008", invoiceDate: "2024-04-20", amount: 150000, status: "Yes", dueDate: "2024-05-20" },
    ],
    risks: [
      { id: "r6", description: "Scope expansion without change order", impact: "High", mitigation: "Formal change request submitted to client. Awaiting approval.", owner: "Sanjay Patel", status: "Open", raisedDate: "2024-05-01" },
    ],
    actionItems: [
      { id: "a6", description: "Get signed change order from client for additional scope", owner: "Meera Krishnan", dueDate: "2024-05-30", status: "Open", priority: "High" },
    ],
    reviewComments: [
      { id: "rc5", date: "2024-05-22", reviewer: "PMO Director", comment: "Scope creep must be formally controlled. Change order must be in place before any additional work.", type: "Risk" },
    ],
  },
];

export const generateProjectId = (existing: string[]): string => {
  const year = new Date().getFullYear();
  let counter = existing.length + 1;
  let newId = `PRJ-${year}-${String(counter).padStart(3, "0")}`;
  while (existing.includes(newId)) {
    counter++;
    newId = `PRJ-${year}-${String(counter).padStart(3, "0")}`;
  }
  return newId;
};
