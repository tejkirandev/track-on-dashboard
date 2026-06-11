import { useState } from "react";
import {
  Typography,
  Card,
  Upload,
  Button,
  Table,
  Alert,
  Steps,
  Space,
  Tag,
  Divider,
  Progress,
  Row,
  Col,
  Descriptions,
  message,
} from "antd";
import {
  InboxOutlined,
  CheckCircleOutlined,
  FileExcelOutlined,
  DownloadOutlined,
  UploadOutlined,
  EyeOutlined,
} from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";

const { Title, Text, Paragraph } = Typography;
const { Dragger } = Upload;

interface PreviewRow {
  key: number;
  projectId: string;
  projectName: string;
  client: string;
  projectManager: string;
  startDate: string;
  endDate: string;
  plannedRevenue: string;
  status: string;
  valid: boolean;
  errors?: string[];
}

const mockPreviewData: PreviewRow[] = [
  {
    key: 1, projectId: "PRJ-2024-005", projectName: "Supply Chain Optimization", client: "LogiCorp Ltd",
    projectManager: "Vikram Nair", startDate: "2024-06-01", endDate: "2024-11-30",
    plannedRevenue: "$1,500,000", status: "Active", valid: true,
  },
  {
    key: 2, projectId: "PRJ-2024-006", projectName: "Digital Marketing Platform", client: "AdTech Solutions",
    projectManager: "Sneha Patel", startDate: "2024-07-01", endDate: "2024-10-31",
    plannedRevenue: "$800,000", status: "Active", valid: true,
  },
  {
    key: 3, projectId: "PRJ-2024-007", projectName: "HRMS Upgrade", client: "",
    projectManager: "Rohan Mehta", startDate: "2024-08-01", endDate: "2025-01-31",
    plannedRevenue: "$2,200,000", status: "Active", valid: false,
    errors: ["Client name is missing"],
  },
  {
    key: 4, projectId: "PRJ-2024-001", projectName: "Duplicate Project", client: "Test Corp",
    projectManager: "Test Manager", startDate: "2024-01-01", endDate: "2024-12-31",
    plannedRevenue: "$500,000", status: "Active", valid: false,
    errors: ["Project ID PRJ-2024-001 already exists"],
  },
];

const previewColumns: ColumnsType<PreviewRow> = [
  { title: "Project ID", dataIndex: "projectId", key: "projectId", width: 130, render: (v) => <Tag color="blue">{v}</Tag> },
  { title: "Project Name", dataIndex: "projectName", key: "projectName", width: 200 },
  { title: "Client", dataIndex: "client", key: "client", width: 160 },
  { title: "PM", dataIndex: "projectManager", key: "projectManager", width: 130 },
  { title: "Start", dataIndex: "startDate", key: "startDate", width: 100 },
  { title: "End", dataIndex: "endDate", key: "endDate", width: 100 },
  { title: "Revenue", dataIndex: "plannedRevenue", key: "plannedRevenue", width: 110 },
  {
    title: "Validation", key: "valid", width: 160,
    render: (_, r) =>
      r.valid ? (
        <Tag icon={<CheckCircleOutlined />} color="success">Valid</Tag>
      ) : (
        <Space direction="vertical" size={0}>
          <Tag color="error">Invalid</Tag>
          {r.errors?.map((e, i) => (
            <Text key={i} style={{ fontSize: 11, color: "#ff4d4f" }}>{e}</Text>
          ))}
        </Space>
      ),
  },
];

export function ProjectSetupImport() {
  const [step, setStep] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [fileName, setFileName] = useState("");
  const [imported, setImported] = useState(false);

  const validRows = mockPreviewData.filter((r) => r.valid).length;
  const invalidRows = mockPreviewData.filter((r) => !r.valid).length;

  const handleUpload = (file: File) => {
    setFileName(file.name);
    setUploading(true);
    setUploadProgress(0);
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setUploading(false);
          setStep(1);
          return 100;
        }
        return prev + 20;
      });
    }, 200);
    return false;
  };

  const handleImport = () => {
    message.success(`${validRows} projects imported successfully!`);
    setImported(true);
    setStep(2);
  };

  const steps = [
    { title: "Upload File", description: "Select Excel file" },
    { title: "Preview & Validate", description: "Review data" },
    { title: "Import", description: "Complete import" },
  ];

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <Title level={3} style={{ margin: 0 }}>Project Setup Import</Title>
        <Text style={{ color: "#8c8c8c" }}>
          Import multiple projects from Excel template
        </Text>
      </div>

      <Row gutter={[20, 20]}>
        <Col xs={24} lg={18}>
          <Card style={{ borderRadius: 12, border: "1px solid #f0f0f0", marginBottom: 20 }}>
            <Steps current={step} items={steps} style={{ marginBottom: 24 }} />

            {/* Step 0: Upload */}
            {step === 0 && (
              <div>
                <Alert
                  type="info"
                  showIcon
                  message="Use the provided Excel template to import projects in bulk."
                  description="Download the template, fill in project details, and upload the file. The system will validate all entries before importing."
                  style={{ marginBottom: 20, borderRadius: 8 }}
                />
                <Dragger
                  accept=".xlsx,.xls,.csv"
                  beforeUpload={handleUpload}
                  showUploadList={false}
                  style={{ borderRadius: 8 }}
                >
                  <div style={{ padding: "24px 0" }}>
                    <p>
                      <InboxOutlined style={{ fontSize: 48, color: "#1677ff" }} />
                    </p>
                    <p style={{ fontSize: 16, fontWeight: 600 }}>Click or drag Excel file to upload</p>
                    <p style={{ color: "#8c8c8c" }}>Supports .xlsx, .xls, .csv formats</p>
                  </div>
                </Dragger>
                {uploading && (
                  <div style={{ marginTop: 16 }}>
                    <Text style={{ color: "#8c8c8c" }}>Processing {fileName}...</Text>
                    <Progress percent={uploadProgress} style={{ marginTop: 8 }} />
                  </div>
                )}
              </div>
            )}

            {/* Step 1: Preview */}
            {step === 1 && (
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                  <Space>
                    <FileExcelOutlined style={{ color: "#52c41a", fontSize: 20 }} />
                    <div>
                      <Text strong>{fileName}</Text>
                      <Text style={{ color: "#8c8c8c", marginLeft: 8, fontSize: 12 }}>
                        {mockPreviewData.length} rows detected
                      </Text>
                    </div>
                  </Space>
                  <Space>
                    <Tag color="success" icon={<CheckCircleOutlined />}>{validRows} valid</Tag>
                    <Tag color="error">{invalidRows} invalid</Tag>
                  </Space>
                </div>

                {invalidRows > 0 && (
                  <Alert
                    type="warning"
                    showIcon
                    message={`${invalidRows} rows have validation errors and will be skipped during import.`}
                    style={{ marginBottom: 16, borderRadius: 8 }}
                  />
                )}

                <Table
                  columns={previewColumns}
                  dataSource={mockPreviewData}
                  size="small"
                  scroll={{ x: 900 }}
                  pagination={false}
                  rowClassName={(r) => r.valid ? "" : "ant-table-row-danger"}
                  style={{ marginBottom: 20 }}
                />

                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <Button onClick={() => setStep(0)}>Back</Button>
                  <Space>
                    <Button icon={<EyeOutlined />}>Preview Report</Button>
                    <Button type="primary" icon={<UploadOutlined />} onClick={handleImport}>
                      Import {validRows} Valid Projects
                    </Button>
                  </Space>
                </div>
              </div>
            )}

            {/* Step 2: Complete */}
            {step === 2 && imported && (
              <div style={{ textAlign: "center", padding: "32px 0" }}>
                <CheckCircleOutlined style={{ fontSize: 64, color: "#52c41a", marginBottom: 16 }} />
                <Title level={4}>Import Completed Successfully</Title>
                <Paragraph style={{ color: "#8c8c8c", maxWidth: 400, margin: "0 auto 24px" }}>
                  {validRows} projects have been imported and are now available in the dashboard.
                  {invalidRows > 0 && ` ${invalidRows} rows were skipped due to validation errors.`}
                </Paragraph>
                <Space>
                  <Button onClick={() => { setStep(0); setImported(false); setFileName(""); }}>
                    Import Another File
                  </Button>
                  <Button type="primary" href="/">Go to Dashboard</Button>
                </Space>
              </div>
            )}
          </Card>
        </Col>

        <Col xs={24} lg={6}>
          <Card
            title="Instructions"
            style={{ borderRadius: 12, border: "1px solid #f0f0f0", marginBottom: 16 }}
          >
            <Space direction="vertical" size={12} style={{ width: "100%" }}>
              <div>
                <Text strong style={{ fontSize: 13 }}>Step 1:</Text>
                <Paragraph style={{ margin: "4px 0 0", fontSize: 13, color: "#595959" }}>
                  Download the Excel template below
                </Paragraph>
              </div>
              <div>
                <Text strong style={{ fontSize: 13 }}>Step 2:</Text>
                <Paragraph style={{ margin: "4px 0 0", fontSize: 13, color: "#595959" }}>
                  Fill in all required fields (marked with *)
                </Paragraph>
              </div>
              <div>
                <Text strong style={{ fontSize: 13 }}>Step 3:</Text>
                <Paragraph style={{ margin: "4px 0 0", fontSize: 13, color: "#595959" }}>
                  Upload the filled template and review validation results
                </Paragraph>
              </div>
              <div>
                <Text strong style={{ fontSize: 13 }}>Step 4:</Text>
                <Paragraph style={{ margin: "4px 0 0", fontSize: 13, color: "#595959" }}>
                  Confirm and complete the import
                </Paragraph>
              </div>
            </Space>
          </Card>

          <Card
            title="Download Template"
            style={{ borderRadius: 12, border: "1px solid #f0f0f0" }}
          >
            <Space direction="vertical" style={{ width: "100%" }}>
              <Button
                block
                icon={<DownloadOutlined />}
                style={{ borderColor: "#52c41a", color: "#52c41a" }}
              >
                Project Template (.xlsx)
              </Button>
              <Divider style={{ margin: "8px 0" }} />
              <Text style={{ fontSize: 12, color: "#8c8c8c" }}>
                Required fields: Project ID, Name, Client, PM, Start Date, End Date, Revenue
              </Text>
            </Space>
          </Card>

          <Card
            title="Validation Rules"
            style={{ borderRadius: 12, border: "1px solid #f0f0f0", marginTop: 16 }}
          >
            <Space direction="vertical" size={8}>
              <Text style={{ fontSize: 12 }}>• Project ID must be unique</Text>
              <Text style={{ fontSize: 12 }}>• Date format: YYYY-MM-DD</Text>
              <Text style={{ fontSize: 12 }}>• Client name is mandatory</Text>
              <Text style={{ fontSize: 12 }}>• Revenue must be numeric</Text>
              <Text style={{ fontSize: 12 }}>• End date must be after start date</Text>
            </Space>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
