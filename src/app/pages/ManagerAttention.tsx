import { useState } from "react";
import {
  Typography,
  Card,
  Table,
  Button,
  Space,
  Tag,
  Row,
  Col,
  Alert,
  Statistic,
  Badge,
  Modal,
  Descriptions,
  List,
  Avatar,
  Timeline,
  Divider,
  Input,
  Form,
  message,
} from "antd";
import {
  WarningOutlined,
  EyeOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  ExclamationCircleOutlined,
  TeamOutlined,
  DollarOutlined,
  CalendarOutlined,
  SendOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router";
import { mockProjects, type Project } from "../data/mockData";
import { RGYBadge } from "../components/RGYBadge";
import type { ColumnsType } from "antd/es/table";

const { Title, Text, Paragraph } = Typography;

function formatCurrency(val: number) {
  if (val >= 1000000) return `₹${(val / 1000000).toFixed(2)}M`;
  if (val >= 1000) return `₹${(val / 1000).toFixed(0)}K`;
  return `₹${val}`;
}

export function ManagerAttention() {
  const navigate = useNavigate();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [escalationModal, setEscalationModal] = useState(false);
  const [form] = Form.useForm();

  const redFlagged = mockProjects.filter((p) => p.redFlagged);
  const atRisk = mockProjects.filter((p) => p.scheduleStatus === "Red" || p.contractStatus === "Red" || p.scopeStatus === "Red");
  const combined = [...new Set([...redFlagged, ...atRisk])];

  const allMilestones = (p: Project) => p.sows.flatMap((s) => s.milestones);
  const overdueCount = (p: Project) => allMilestones(p).filter((m) => m.status === "Overdue").length;
  const totalContract = (p: Project) => p.sows.reduce((s, sow) => s + sow.contractValue, 0);
  const totalInvoiced = (p: Project) => p.invoices.filter((i) => i.status === "Yes").reduce((s, i) => s + i.amount, 0);
  const openRisks = (p: Project) => p.risks.filter((r) => r.status === "Open").length;

  const columns: ColumnsType<Project> = [
    {
      title: "Project", key: "project", width: 220,
      render: (_, r) => (
        <Space direction="vertical" size={2}>
          <Space>
            <Tag color="error">{r.projectId}</Tag>
            {r.redFlagged && <Tag color="error" icon={<WarningOutlined />}>Red Flag</Tag>}
          </Space>
          <Text strong>{r.name}</Text>
          <Text style={{ fontSize: 12, color: "#8c8c8c" }}>{r.client}</Text>
        </Space>
      ),
    },
    {
      title: "PM / DM", key: "team", width: 160,
      render: (_, r) => (
        <Space direction="vertical" size={0}>
          <Space size={4}>
            <TeamOutlined style={{ fontSize: 11, color: "#8c8c8c" }} />
            <Text style={{ fontSize: 12 }}>{r.projectManager}</Text>
          </Space>
          <Text style={{ fontSize: 11, color: "#8c8c8c" }}>DM: {r.deliveryManager}</Text>
        </Space>
      ),
    },
    {
      title: "RGY Status", key: "rgy", width: 200,
      render: (_, r) => (
        <Space direction="vertical" size={4}>
          <Space size={8}>
            <Text style={{ fontSize: 11, color: "#8c8c8c", width: 56 }}>Contract:</Text>
            <RGYBadge status={r.contractStatus} showLabel={false} />
          </Space>
          <Space size={8}>
            <Text style={{ fontSize: 11, color: "#8c8c8c", width: 56 }}>Schedule:</Text>
            <RGYBadge status={r.scheduleStatus} showLabel={false} />
          </Space>
          <Space size={8}>
            <Text style={{ fontSize: 11, color: "#8c8c8c", width: 56 }}>Scope:</Text>
            <RGYBadge status={r.scopeStatus} showLabel={false} />
          </Space>
        </Space>
      ),
    },
    {
      title: "Issues", key: "issues", width: 130,
      render: (_, r) => (
        <Space direction="vertical" size={4}>
          {overdueCount(r) > 0 && (
            <Space size={4}>
              <CloseCircleOutlined style={{ color: "#ff4d4f", fontSize: 11 }} />
              <Text style={{ fontSize: 12, color: "#ff4d4f" }}>{overdueCount(r)} overdue milestones</Text>
            </Space>
          )}
          {openRisks(r) > 0 && (
            <Space size={4}>
              <ExclamationCircleOutlined style={{ color: "#faad14", fontSize: 11 }} />
              <Text style={{ fontSize: 12, color: "#faad14" }}>{openRisks(r)} open risks</Text>
            </Space>
          )}
          {r.redFlagged && (
            <Space size={4}>
              <WarningOutlined style={{ color: "#ff4d4f", fontSize: 11 }} />
              <Text style={{ fontSize: 12, color: "#ff4d4f" }}>Red flagged</Text>
            </Space>
          )}
        </Space>
      ),
    },
    {
      title: "Financial", key: "financial", width: 140,
      render: (_, r) => (
        <Space direction="vertical" size={2}>
          <Space size={4}>
            <DollarOutlined style={{ color: "#1677ff", fontSize: 11 }} />
            <Text style={{ fontSize: 12 }}>Contract: {formatCurrency(totalContract(r))}</Text>
          </Space>
          <Space size={4}>
            <CheckCircleOutlined style={{ color: "#52c41a", fontSize: 11 }} />
            <Text style={{ fontSize: 12, color: "#52c41a" }}>Invoiced: {formatCurrency(totalInvoiced(r))}</Text>
          </Space>
        </Space>
      ),
    },
    {
      title: "Last Review", dataIndex: "lastReviewDate", key: "lastReview", width: 110,
      render: (v) => (
        <Space size={4}>
          <CalendarOutlined style={{ fontSize: 11, color: "#8c8c8c" }} />
          <Text style={{ fontSize: 12 }}>{v}</Text>
        </Space>
      ),
    },
    {
      title: "Actions", key: "actions", width: 120, fixed: "right",
      render: (_, r) => (
        <Space>
          <Button icon={<EyeOutlined />} size="small" onClick={() => setSelectedProject(r)}>
            Details
          </Button>
          <Button icon={<EyeOutlined />} size="small" type="link" onClick={() => navigate(`/projects/${r.id}`)}>
            Full
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <Title level={3} style={{ margin: 0 }}>Manager Attention — Red Flag Projects</Title>
        <Text style={{ color: "#8c8c8c" }}>
          Projects requiring immediate management review and intervention
        </Text>
      </div>

      {/* Alert Banner */}
      <Alert
        type="error"
        icon={<WarningOutlined />}
        showIcon
        message={`${combined.length} projects require your immediate attention`}
        description={`${redFlagged.length} red-flagged projects · ${atRisk.length} at-risk projects. Immediate action is required to mitigate risks and prevent revenue impact.`}
        style={{ marginBottom: 20, borderRadius: 8 }}
      />

      {/* Summary Cards */}
      <Row gutter={[16, 16]} style={{ marginBottom: 20 }}>
        <Col xs={12} md={6}>
          <Card
            style={{ borderRadius: 12, border: "2px solid #ff4d4f", background: "#fff1f0" }}
            styles={{ body: { padding: "16px 20px" } }}
          >
            <Statistic
              title={<Text style={{ color: "#ff4d4f" }}>Red Flagged</Text>}
              value={redFlagged.length}
              prefix={<WarningOutlined />}
              valueStyle={{ color: "#ff4d4f", fontSize: 28 }}
            />
          </Card>
        </Col>
        <Col xs={12} md={6}>
          <Card style={{ borderRadius: 12, border: "1px solid #fff7e6", background: "#fff7e6" }}>
            <Statistic
              title="Schedule Red"
              value={mockProjects.filter((p) => p.scheduleStatus === "Red").length}
              valueStyle={{ color: "#fa8c16", fontSize: 28 }}
            />
          </Card>
        </Col>
        <Col xs={12} md={6}>
          <Card style={{ borderRadius: 12, border: "1px solid #f0f0f0" }}>
            <Statistic
              title="Open Risks (All)"
              value={mockProjects.flatMap((p) => p.risks).filter((r) => r.status === "Open").length}
              valueStyle={{ color: "#faad14", fontSize: 28 }}
            />
          </Card>
        </Col>
        <Col xs={12} md={6}>
          <Card style={{ borderRadius: 12, border: "1px solid #f0f0f0" }}>
            <Statistic
              title="Overdue Milestones"
              value={mockProjects.flatMap((p) => p.sows.flatMap((s) => s.milestones)).filter((m) => m.status === "Overdue").length}
              valueStyle={{ color: "#ff4d4f", fontSize: 28 }}
            />
          </Card>
        </Col>
      </Row>

      {/* Table */}
      <Card style={{ borderRadius: 12, border: "1px solid #f0f0f0" }}>
        <Table
          columns={columns}
          dataSource={combined}
          rowKey="id"
          scroll={{ x: 1100 }}
          pagination={false}
          rowClassName={() => "ant-table-row-danger"}
        />
      </Card>

      {/* Detail Panel */}
      <Modal
        title={
          <Space>
            <WarningOutlined style={{ color: "#ff4d4f" }} />
            <span>Red Flag Details: {selectedProject?.projectId}</span>
          </Space>
        }
        open={!!selectedProject}
        onCancel={() => setSelectedProject(null)}
        width={680}
        footer={[
          <Button key="close" onClick={() => setSelectedProject(null)}>Close</Button>,
          <Button key="view" type="default" onClick={() => { navigate(`/projects/${selectedProject?.id}`); setSelectedProject(null); }}>
            View Full Details
          </Button>,
          <Button key="escalate" type="primary" danger icon={<SendOutlined />} onClick={() => setEscalationModal(true)}>
            Escalate
          </Button>,
        ]}
      >
        {selectedProject && (
          <div>
            <Descriptions bordered size="small" column={2} style={{ marginBottom: 16 }}>
              <Descriptions.Item label="Project">{selectedProject.name}</Descriptions.Item>
              <Descriptions.Item label="Client">{selectedProject.client}</Descriptions.Item>
              <Descriptions.Item label="PM">{selectedProject.projectManager}</Descriptions.Item>
              <Descriptions.Item label="DM">{selectedProject.deliveryManager}</Descriptions.Item>
              <Descriptions.Item label="End Date">{selectedProject.endDate}</Descriptions.Item>
              <Descriptions.Item label="Status">
                <Tag color={selectedProject.status === "At Risk" ? "error" : "processing"}>{selectedProject.status}</Tag>
              </Descriptions.Item>
            </Descriptions>

            {selectedProject.redFlagged && (
              <Alert
                type="error"
                showIcon
                message="Red Flag Reason"
                description={selectedProject.redFlagReason}
                style={{ marginBottom: 16, borderRadius: 8 }}
              />
            )}

            <Divider>Open Risks</Divider>
            <List
              size="small"
              dataSource={selectedProject.risks.filter((r) => r.status === "Open")}
              renderItem={(r) => (
                <List.Item>
                  <Space>
                    <Tag color={r.impact === "High" ? "error" : "warning"}>{r.impact}</Tag>
                    <Text>{r.description}</Text>
                    <Text style={{ color: "#8c8c8c", fontSize: 12 }}>— {r.owner}</Text>
                  </Space>
                </List.Item>
              )}
              locale={{ emptyText: "No open risks" }}
            />

            <Divider>Open Action Items</Divider>
            <List
              size="small"
              dataSource={selectedProject.actionItems.filter((a) => a.status !== "Closed")}
              renderItem={(a) => (
                <List.Item>
                  <Space>
                    <Tag color={a.priority === "High" ? "error" : "warning"}>{a.priority}</Tag>
                    <Text>{a.description}</Text>
                    <Text style={{ color: "#8c8c8c", fontSize: 12 }}>Due: {a.dueDate}</Text>
                  </Space>
                </List.Item>
              )}
              locale={{ emptyText: "No open actions" }}
            />
          </div>
        )}
      </Modal>

      {/* Escalation Modal */}
      <Modal
        title="Escalate Project"
        open={escalationModal}
        onOk={async () => {
          try {
            await form.validateFields();
            message.success("Escalation sent to senior management!");
            setEscalationModal(false);
            form.resetFields();
          } catch { /* validation */ }
        }}
        onCancel={() => setEscalationModal(false)}
        okText="Send Escalation"
        okButtonProps={{ danger: true }}
      >
        <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
          <Form.Item label="Escalate To" name="to" rules={[{ required: true }]}>
            <Input placeholder="e.g., VP Delivery, CXO" />
          </Form.Item>
          <Form.Item label="Escalation Summary" name="summary" rules={[{ required: true }]}>
            <Input.TextArea
              rows={4}
              placeholder="Describe the issue and what immediate action is required..."
              defaultValue={selectedProject?.redFlagReason}
            />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
