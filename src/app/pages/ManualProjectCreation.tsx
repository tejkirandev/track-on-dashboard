import { useState } from "react";
import {
  Typography,
  Form,
  Input,
  Select,
  DatePicker,
  InputNumber,
  Button,
  Card,
  Row,
  Col,
  Alert,
  Space,
  Tag,
  Divider,
  Steps,
  message,
} from "antd";
import {
  CheckCircleOutlined,
  PlusOutlined,
  ReloadOutlined,
} from "@ant-design/icons";
import { mockProjects, generateProjectId } from "../data/mockData";

const { Title, Text } = Typography;

const existingIds = mockProjects.map((p) => p.projectId);

export function ManualProjectCreation() {
  const [form] = Form.useForm();
  const [step, setStep] = useState(0);
  const [created, setCreated] = useState(false);
  const [projectIdInput, setProjectIdInput] = useState("");
  const [idStatus, setIdStatus] = useState<"idle" | "valid" | "invalid">("idle");

  const suggestedId = generateProjectId(existingIds);

  const validateProjectId = (id: string) => {
    if (!id) { setIdStatus("idle"); return; }
    const taken = existingIds.includes(id);
    setIdStatus(taken ? "invalid" : "valid");
  };

  const handleIdChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setProjectIdInput(val);
    validateProjectId(val);
    form.setFieldValue("projectId", val);
  };

  const useSuggested = () => {
    setProjectIdInput(suggestedId);
    validateProjectId(suggestedId);
    form.setFieldValue("projectId", suggestedId);
  };

  const handleSubmit = async () => {
    try {
      await form.validateFields();
      message.success("Project created successfully!");
      setCreated(true);
      setStep(2);
    } catch {
      // validation errors shown in form
    }
  };

  const handleReset = () => {
    form.resetFields();
    setProjectIdInput("");
    setIdStatus("idle");
    setCreated(false);
    setStep(0);
  };

  if (created) {
    return (
      <div>
        <div style={{ marginBottom: 24 }}>
          <Title level={3} style={{ margin: 0 }}>Create Project</Title>
        </div>
        <Card style={{ borderRadius: 12, border: "1px solid #f0f0f0", textAlign: "center", padding: "40px 24px" }}>
          <CheckCircleOutlined style={{ fontSize: 64, color: "#52c41a", marginBottom: 16 }} />
          <Title level={4}>Project Created Successfully!</Title>
          <Text style={{ color: "#8c8c8c", display: "block", marginBottom: 24 }}>
            Project ID: <Tag color="blue">{projectIdInput}</Tag>
          </Text>
          <Space>
            <Button onClick={handleReset} icon={<PlusOutlined />}>Create Another</Button>
            <Button type="primary" href="/">Go to Dashboard</Button>
          </Space>
        </Card>
      </div>
    );
  }

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <Title level={3} style={{ margin: 0 }}>Create New Project</Title>
        <Text style={{ color: "#8c8c8c" }}>Manually set up a new project with all required details</Text>
      </div>

      <Row gutter={[20, 20]}>
        <Col xs={24} lg={17}>
          <Card style={{ borderRadius: 12, border: "1px solid #f0f0f0" }}>
            <Form
              form={form}
              layout="vertical"
              requiredMark="optional"
              size="large"
            >
              {/* Project Identification */}
              <Title level={5} style={{ color: "#1677ff", marginTop: 0 }}>Project Identification</Title>
              <Row gutter={16}>
                <Col xs={24} md={12}>
                  <Form.Item
                    label="Project ID"
                    name="projectId"
                    required
                    extra={
                      <Space size={4} style={{ marginTop: 4 }}>
                        <Text style={{ fontSize: 12, color: "#8c8c8c" }}>Suggested:</Text>
                        <Button type="link" size="small" style={{ padding: 0, height: "auto" }} onClick={useSuggested}>
                          Use {suggestedId}
                        </Button>
                      </Space>
                    }
                    validateStatus={
                      idStatus === "valid" ? "success" : idStatus === "invalid" ? "error" : undefined
                    }
                    help={
                      idStatus === "invalid"
                        ? "This Project ID already exists. Please choose a unique ID."
                        : idStatus === "valid"
                        ? "Project ID is available"
                        : undefined
                    }
                    rules={[
                      { required: true, message: "Project ID is required" },
                      { pattern: /^PRJ-\d{4}-\d{3,}$/, message: "Format: PRJ-YYYY-NNN" },
                    ]}
                  >
                    <Input
                      placeholder="e.g., PRJ-2024-005"
                      value={projectIdInput}
                      onChange={handleIdChange}
                      suffix={
                        idStatus === "valid" ? (
                          <CheckCircleOutlined style={{ color: "#52c41a" }} />
                        ) : null
                      }
                    />
                  </Form.Item>
                </Col>
                <Col xs={24} md={12}>
                  <Form.Item
                    label="SOW ID"
                    name="sowId"
                    rules={[{ required: true, message: "SOW ID is required" }]}
                  >
                    <Input placeholder="e.g., SOW-2024-005" />
                  </Form.Item>
                </Col>
                <Col xs={24} md={12}>
                  <Form.Item
                    label="Project Name"
                    name="name"
                    rules={[{ required: true, message: "Project name is required" }]}
                  >
                    <Input placeholder="Enter descriptive project name" />
                  </Form.Item>
                </Col>
                <Col xs={24} md={12}>
                  <Form.Item
                    label="Customer Name"
                    name="customerName"
                    rules={[{ required: true, message: "Customer name is required" }]}
                  >
                    <Input placeholder="Customer organization name" />
                  </Form.Item>
                </Col>
              
                <Col xs={24}>
                  <Form.Item label="Project Description" name="description">
                    <Input.TextArea rows={3} placeholder="Brief description of the project scope and objectives" />
                  </Form.Item>
                </Col>
              </Row>

              <Divider />

              {/* Team */}
              <Title level={5} style={{ color: "#1677ff", marginTop: 0 }}>Project Team</Title>
              <Row gutter={16}>
                <Col xs={24} md={12}>
                  <Form.Item
                    label="Manager Name"
                    name="managerName"
                    rules={[{ required: true, message: "Project manager is required" }]}
                  >
                    <Input placeholder="PM full name" />
                  </Form.Item>
                </Col>
               
                <Col xs={24} md={12}>
                  <Form.Item
                    label="Start Date"
                    name="startDate"
                    rules={[{ required: true, message: "Start date is required" }]}
                  >
                    <DatePicker style={{ width: "100%" }} format="YYYY-MM-DD" />
                  </Form.Item>
                </Col>
                <Col xs={24} md={12}>
                  <Form.Item
                    label="End Date"
                    name="endDate"
                    dependencies={["startDate"]}
                    rules={[
                      { required: true, message: "End date is required" },
                      ({ getFieldValue }) => ({
                        validator(_, value) {
                          if (!value || !getFieldValue("startDate") || value > getFieldValue("startDate")) {
                            return Promise.resolve();
                          }
                          return Promise.reject("End date must be after start date");
                        },
                      }),
                    ]}
                  >
                    <DatePicker style={{ width: "100%" }} format="YYYY-MM-DD" />
                  </Form.Item>
                </Col>
              </Row>

              <Divider />

           

              <div style={{ display: "flex", justifyContent: "flex-end", gap: 12, paddingTop: 8 }}>
                <Button icon={<ReloadOutlined />} onClick={handleReset}>Reset</Button>
                <Button
                  type="primary"
                  onClick={handleSubmit}
                  disabled={idStatus === "invalid"}
                  size="large"
                >
                  Create Project
                </Button>
              </div>
            </Form>
          </Card>
        </Col>

        <Col xs={24} lg={7}>
          <Card
            title="Validation Checklist"
            style={{ borderRadius: 12, border: "1px solid #f0f0f0", marginBottom: 16 }}
          >
            <Space direction="vertical" size={10} style={{ width: "100%" }}>
              {[
                "Unique Project ID (format: PRJ-YYYY-NNN)",
                "Client name is mandatory",
                "End date must be after start date",
                "Planned revenue must be positive",
                "PM and DM must be assigned",
              ].map((rule, i) => (
                <div key={i} style={{ display: "flex", gap: 8 }}>
                  <CheckCircleOutlined style={{ color: "#52c41a", marginTop: 2, flexShrink: 0 }} />
                  <Text style={{ fontSize: 13 }}>{rule}</Text>
                </div>
              ))}
            </Space>
          </Card>

          <Alert
            type="info"
            showIcon
            message="After creation, you can add SOW details, milestones, and team members from the project details page."
            style={{ borderRadius: 8 }}
          />
        </Col>
      </Row>
    </div>
  );
}
