import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import {
  Typography,
  Card,
  Row,
  Col,
  Tabs,
  Tag,
  Button,
  Descriptions,
  Table,
  Space,
  Progress,
  Alert,
  Statistic,
  Divider,
  Badge,
  Timeline,
  List,
  Avatar,
} from "antd";
import {
  ArrowLeftOutlined,
  WarningOutlined,
  DollarOutlined,
  FileTextOutlined,
  TeamOutlined,
  BellOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  ExclamationCircleOutlined,
  EditOutlined,
} from "@ant-design/icons";
import { mockProjects } from "../data/mockData";
import { RGYBadge } from "../components/RGYBadge";
import type { ColumnsType } from "antd/es/table";
import type { Milestone, Invoice, Risk, ActionItem } from "../data/mockData";

const { Title, Text, Paragraph } = Typography;

function formatCurrency(val: number) {
  if (val >= 1000000) return `₹${(val / 1000000).toFixed(2)}M`;
  if (val >= 1000) return `₹${(val / 1000).toFixed(0)}K`;
  return `₹${val}`;
}

const statusColors: Record<string, string> = {
  Active: "green",
  "On Hold": "orange",
  Completed: "blue",
  "At Risk": "red",
  Pending: "default",
  Completed2: "success",
  Overdue: "error",
  Open: "orange",
  Closed: "green",
  Mitigated: "blue",
  "In Progress": "processing",
  Yes: "success",
  No: "error",
};

export function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");

  const project = mockProjects.find((p) => p.id === id);

  if (!project) {
    return (
      <Alert
        type="error"
        message="Project not found"
        description="The project you're looking for doesn't exist."
        action={<Button onClick={() => navigate("/")}>Back to Dashboard</Button>}
      />
    );
  }

  const allMilestones = project.sows.flatMap((s) =>
    s.milestones.map((m) => ({ ...m, sowTitle: s.title, sowNumber: s.sowNumber }))
  );
  const totalContractValue = project.sows.reduce((s, sow) => s + sow.contractValue, 0);
  const totalInvoiced = project.invoices.filter((i) => i.status === "Yes").reduce((s, i) => s + i.amount, 0);
  const remaining = totalContractValue - totalInvoiced;
  const completedMilestones = allMilestones.filter((m) => m.status === "Completed").length;
  const progressPct = allMilestones.length ? Math.round((completedMilestones / allMilestones.length) * 100) : 0;
  const ebitdaPct = project.plannedRevenue ? ((project.actualEBITDA / project.plannedRevenue) * 100).toFixed(1) : "0";

  const milestoneColumns: ColumnsType<typeof allMilestones[0]> = [
    { title: "Milestone", dataIndex: "name", key: "name", width: 200 },
    { title: "SOW", dataIndex: "sowNumber", key: "sowNumber", width: 130, render: (v) => <Tag>{v}</Tag> },
    { title: "Due Date", dataIndex: "dueDate", key: "dueDate", width: 110 },
    {
      title: "Status", dataIndex: "status", key: "status", width: 100,
      render: (v) => (
        <Tag
          color={v === "Completed" ? "success" : v === "Overdue" ? "error" : "default"}
          icon={v === "Completed" ? <CheckCircleOutlined /> : v === "Overdue" ? <CloseCircleOutlined /> : <ExclamationCircleOutlined />}
        >
          {v}
        </Tag>
      ),
    },
    {
      title: "Payment", dataIndex: "paymentAmount", key: "paymentAmount", width: 120,
      render: (v) => <Text strong>{formatCurrency(v)}</Text>,
    },
    {
      title: "Invoiced", dataIndex: "invoiced", key: "invoiced", width: 90,
      render: (v) => v ? <Badge status="success" text="Yes" /> : <Badge status="error" text="No" />,
    },
  ];

  const invoiceColumns: ColumnsType<Invoice> = [
    { title: "Invoice #", dataIndex: "invoiceNumber", key: "invoiceNumber" },
    { title: "Milestone", dataIndex: "milestoneName", key: "milestoneName" },
    { title: "Date", dataIndex: "invoiceDate", key: "invoiceDate" },
    { title: "Due Date", dataIndex: "dueDate", key: "dueDate" },
    {
      title: "Amount", dataIndex: "amount", key: "amount",
      render: (v) => <Text strong style={{ color: "#1677ff" }}>{formatCurrency(v)}</Text>,
    },
    {
      title: "Status", dataIndex: "status", key: "status",
      render: (v, r) => (
        <Space direction="vertical" size={0}>
          <Tag color={v === "Yes" ? "success" : v === "No" ? "error" : "warning"}>{v}</Tag>
          {v === "No" && r.reason && <Text style={{ fontSize: 11, color: "#8c8c8c" }}>{r.reason}</Text>}
        </Space>
      ),
    },
  ];

  const riskColumns: ColumnsType<Risk> = [
    { title: "Description", dataIndex: "description", key: "description", width: 260 },
    {
      title: "Impact", dataIndex: "impact", key: "impact", width: 90,
      render: (v) => <Tag color={v === "High" ? "error" : v === "Medium" ? "warning" : "default"}>{v}</Tag>,
    },
    { title: "Owner", dataIndex: "owner", key: "owner", width: 130 },
    {
      title: "Status", dataIndex: "status", key: "status", width: 100,
      render: (v) => <Tag color={statusColors[v] || "default"}>{v}</Tag>,
    },
    { title: "Mitigation", dataIndex: "mitigation", key: "mitigation" },
  ];

  const actionColumns: ColumnsType<ActionItem> = [
    { title: "Action Item", dataIndex: "description", key: "description", width: 260 },
    { title: "Owner", dataIndex: "owner", key: "owner", width: 130 },
    { title: "Due Date", dataIndex: "dueDate", key: "dueDate", width: 110 },
    {
      title: "Priority", dataIndex: "priority", key: "priority", width: 90,
      render: (v) => <Tag color={v === "High" ? "error" : v === "Medium" ? "warning" : "default"}>{v}</Tag>,
    },
    {
      title: "Status", dataIndex: "status", key: "status", width: 110,
      render: (v) => <Tag color={statusColors[v] || "default"}>{v}</Tag>,
    },
  ];

  return (
    <div>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
        <Button icon={<ArrowLeftOutlined />} onClick={() => navigate("/")} />
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <Tag color="blue">{project.projectId}</Tag>
            <Tag color={project.status === "At Risk" ? "error" : "success"}>{project.status}</Tag>
            {project.redFlagged && (
              <Tag icon={<WarningOutlined />} color="error">Red Flagged</Tag>
            )}
          </div>
          <Title level={4} style={{ margin: "4px 0 0" }}>{project.name}</Title>
          <Text style={{ color: "#8c8c8c" }}>{project.client}</Text>
        </div>
        <Space>
          <Button icon={<EditOutlined />}>Edit Project</Button>
          <Button
            type="primary"
            icon={<BellOutlined />}
            onClick={() => navigate("/review")}
          >
            Review
          </Button>
        </Space>
      </div>

      {/* Red Flag Alert */}
      {project.redFlagged && (
        <Alert
          type="error"
          icon={<WarningOutlined />}
          showIcon
          message="Red Flag Project"
          description={project.redFlagReason}
          style={{ marginBottom: 20, borderRadius: 8 }}
        />
      )}

      {/* RGY Status Bar */}
      <Card
        style={{ borderRadius: 12, marginBottom: 20, border: "1px solid #f0f0f0" }}
        styles={{ body: { padding: "16px 24px" } }}
      >
        <Row gutter={24} align="middle">
          <Col>
            <Text style={{ color: "#8c8c8c", fontSize: 13, marginRight: 8 }}>Contract:</Text>
            <RGYBadge status={project.contractStatus} />
          </Col>
          <Col>
            <Text style={{ color: "#8c8c8c", fontSize: 13, marginRight: 8 }}>Schedule:</Text>
            <RGYBadge status={project.scheduleStatus} />
          </Col>
          <Col>
            <Text style={{ color: "#8c8c8c", fontSize: 13, marginRight: 8 }}>Scope:</Text>
            <RGYBadge status={project.scopeStatus} />
          </Col>
          <Col flex={1} style={{ textAlign: "right" }}>
            <Space size={24}>
              <div>
                <Text style={{ color: "#8c8c8c", fontSize: 12 }}>Last Review</Text>
                <Text style={{ display: "block", fontWeight: 600 }}>{project.lastReviewDate}</Text>
              </div>
              <div>
                <Text style={{ color: "#8c8c8c", fontSize: 12 }}>Next Review</Text>
                <Text style={{ display: "block", fontWeight: 600, color: "#1677ff" }}>{project.nextReviewDate}</Text>
              </div>
            </Space>
          </Col>
        </Row>
      </Card>

      {/* Summary Stats */}
      <Row gutter={[16, 16]} style={{ marginBottom: 20 }}>
        <Col xs={12} md={6}>
          <Card style={{ borderRadius: 12, textAlign: "center", border: "1px solid #f0f0f0" }}>
            <Statistic
              title="Planned Revenue"
              value={formatCurrency(project.plannedRevenue)}
              valueStyle={{ fontSize: 20 }}
            />
          </Card>
        </Col>
        <Col xs={12} md={6}>
          <Card style={{ borderRadius: 12, textAlign: "center", border: "1px solid #f0f0f0" }}>
            <Statistic
              title="Actual Revenue"
              value={formatCurrency(project.actualRevenue)}
              valueStyle={{ fontSize: 20, color: "#52c41a" }}
            />
          </Card>
        </Col>
        <Col xs={12} md={6}>
          <Card style={{ borderRadius: 12, textAlign: "center", border: "1px solid #f0f0f0" }}>
            <Statistic
              title="Total Invoiced"
              value={formatCurrency(totalInvoiced)}
              valueStyle={{ fontSize: 20, color: "#1677ff" }}
            />
            <Text style={{ fontSize: 11, color: "#8c8c8c" }}>Remaining: {formatCurrency(remaining)}</Text>
          </Card>
        </Col>
        <Col xs={12} md={6}>
          <Card style={{ borderRadius: 12, textAlign: "center", border: "1px solid #f0f0f0" }}>
            <Statistic
              title="EBITDA %"
              value={ebitdaPct}
              suffix="%"
              valueStyle={{ fontSize: 20, color: parseFloat(ebitdaPct) > 20 ? "#52c41a" : "#faad14" }}
            />
          </Card>
        </Col>
      </Row>

      {/* Tabs */}
      <Card style={{ borderRadius: 12, border: "1px solid #f0f0f0" }}>
        <Tabs
          activeKey={activeTab}
          onChange={setActiveTab}
          items={[
            {
              key: "overview",
              label: "Overview",
              children: (
                <div>
                  <Row gutter={24}>
                    <Col xs={24} md={14}>
                      <Descriptions title="Project Information" bordered size="small" column={2}>
                        <Descriptions.Item label="Project ID">{project.projectId}</Descriptions.Item>
                        <Descriptions.Item label="SOW ID">{project.sowId}</Descriptions.Item>
                        <Descriptions.Item label="Client" span={2}>{project.client}</Descriptions.Item>
                        <Descriptions.Item label="Project Manager">{project.projectManager}</Descriptions.Item>
                        <Descriptions.Item label="Delivery Manager">{project.deliveryManager}</Descriptions.Item>
                        <Descriptions.Item label="Start Date">{project.startDate}</Descriptions.Item>
                        <Descriptions.Item label="End Date">{project.endDate}</Descriptions.Item>
                        <Descriptions.Item label="Description" span={2}>
                          <Paragraph style={{ margin: 0 }}>{project.description}</Paragraph>
                        </Descriptions.Item>
                        <Descriptions.Item label="Technologies" span={2}>
                          <Space wrap>
                            {project.technology.map((t) => (
                              <Tag key={t} color="geekblue">{t}</Tag>
                            ))}
                          </Space>
                        </Descriptions.Item>
                      </Descriptions>
                    </Col>
                    <Col xs={24} md={10}>
                      <div style={{ marginBottom: 20 }}>
                        <Text style={{ fontWeight: 600, display: "block", marginBottom: 12 }}>
                          Milestone Progress
                        </Text>
                        <Progress
                          type="circle"
                          percent={progressPct}
                          size={120}
                          strokeColor={{ "0%": "#108ee9", "100%": "#87d068" }}
                        />
                        <div style={{ marginTop: 12 }}>
                          <Text style={{ color: "#8c8c8c" }}>
                            {completedMilestones} of {allMilestones.length} milestones completed
                          </Text>
                        </div>
                      </div>
                      <Divider />
                      <div>
                        <Text style={{ fontWeight: 600, display: "block", marginBottom: 12 }}>
                          Financial Summary
                        </Text>
                        <div style={{ marginBottom: 8 }}>
                          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                            <Text style={{ fontSize: 12, color: "#8c8c8c" }}>Revenue Achievement</Text>
                            <Text style={{ fontSize: 12, fontWeight: 600 }}>
                              {project.plannedRevenue ? Math.round((project.actualRevenue / project.plannedRevenue) * 100) : 0}%
                            </Text>
                          </div>
                          <Progress
                            percent={project.plannedRevenue ? Math.round((project.actualRevenue / project.plannedRevenue) * 100) : 0}
                            size="small"
                            strokeColor="#1677ff"
                            showInfo={false}
                          />
                        </div>
                        <div>
                          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                            <Text style={{ fontSize: 12, color: "#8c8c8c" }}>EBITDA Achievement</Text>
                            <Text style={{ fontSize: 12, fontWeight: 600 }}>
                              {project.plannedEBITDA ? Math.round((project.actualEBITDA / project.plannedEBITDA) * 100) : 0}%
                            </Text>
                          </div>
                          <Progress
                            percent={project.plannedEBITDA ? Math.round((project.actualEBITDA / project.plannedEBITDA) * 100) : 0}
                            size="small"
                            strokeColor="#52c41a"
                            showInfo={false}
                          />
                        </div>
                      </div>
                    </Col>
                  </Row>
                </div>
              ),
            },
            {
              key: "sows",
              label: `SOWs (${project.sows.length})`,
              children: (
                <div>
                  {project.sows.map((sow) => (
                    <Card
                      key={sow.id}
                      style={{ marginBottom: 16, borderRadius: 8, border: "1px solid #f0f0f0" }}
                      title={
                        <Space>
                          <FileTextOutlined />
                          <Text strong>{sow.title}</Text>
                          <Tag>{sow.sowNumber}</Tag>
                        </Space>
                      }
                    >
                      <Descriptions size="small" column={3}>
                        <Descriptions.Item label="Contract Value">
                          <Text strong style={{ color: "#1677ff" }}>{formatCurrency(sow.contractValue)}</Text>
                        </Descriptions.Item>
                        <Descriptions.Item label="Start">{sow.startDate}</Descriptions.Item>
                        <Descriptions.Item label="End">{sow.endDate}</Descriptions.Item>
                        <Descriptions.Item label="Scope" span={3}>{sow.scope}</Descriptions.Item>
                      </Descriptions>
                    </Card>
                  ))}
                </div>
              ),
            },
            {
              key: "milestones",
              label: `Milestones (${allMilestones.length})`,
              children: (
                <Table
                  columns={milestoneColumns}
                  dataSource={allMilestones}
                  rowKey="id"
                  size="small"
                  scroll={{ x: 700 }}
                  pagination={false}
                />
              ),
            },
            {
              key: "invoices",
              label: `Invoices (${project.invoices.length})`,
              children: (
                <div>
                  <Row gutter={16} style={{ marginBottom: 16 }}>
                    <Col span={8}>
                      <Card style={{ borderRadius: 8, textAlign: "center", background: "#f6ffed", border: "1px solid #b7eb8f" }}>
                        <DollarOutlined style={{ fontSize: 24, color: "#52c41a" }} />
                        <div style={{ fontWeight: 700, fontSize: 18, color: "#52c41a" }}>{formatCurrency(totalInvoiced)}</div>
                        <Text style={{ color: "#8c8c8c", fontSize: 12 }}>Total Invoiced</Text>
                      </Card>
                    </Col>
                    <Col span={8}>
                      <Card style={{ borderRadius: 8, textAlign: "center", background: "#fff7e6", border: "1px solid #ffd591" }}>
                        <DollarOutlined style={{ fontSize: 24, color: "#fa8c16" }} />
                        <div style={{ fontWeight: 700, fontSize: 18, color: "#fa8c16" }}>{formatCurrency(remaining)}</div>
                        <Text style={{ color: "#8c8c8c", fontSize: 12 }}>Remaining to Invoice</Text>
                      </Card>
                    </Col>
                    <Col span={8}>
                      <Card style={{ borderRadius: 8, textAlign: "center", background: "#e6f4ff", border: "1px solid #91caff" }}>
                        <DollarOutlined style={{ fontSize: 24, color: "#1677ff" }} />
                        <div style={{ fontWeight: 700, fontSize: 18, color: "#1677ff" }}>{formatCurrency(totalContractValue)}</div>
                        <Text style={{ color: "#8c8c8c", fontSize: 12 }}>Total Contract Value</Text>
                      </Card>
                    </Col>
                  </Row>
                  <Table
                    columns={invoiceColumns}
                    dataSource={project.invoices}
                    rowKey="id"
                    size="small"
                    scroll={{ x: 700 }}
                    pagination={false}
                  />
                </div>
              ),
            },
            {
              key: "risks",
              label: `Risks (${project.risks.length})`,
              children: (
                <Table
                  columns={riskColumns}
                  dataSource={project.risks}
                  rowKey="id"
                  size="small"
                  scroll={{ x: 700 }}
                  pagination={false}
                />
              ),
            },
            {
              key: "actions",
              label: `Action Items (${project.actionItems.length})`,
              children: (
                <Table
                  columns={actionColumns}
                  dataSource={project.actionItems}
                  rowKey="id"
                  size="small"
                  scroll={{ x: 700 }}
                  pagination={false}
                />
              ),
            },
            {
              key: "comments",
              label: "Review Comments",
              children: (
                <div>
                  <List
                    dataSource={project.reviewComments}
                    renderItem={(item) => (
                      <List.Item>
                        <List.Item.Meta
                          avatar={<Avatar style={{ background: "#1677ff" }}>{item.reviewer[0]}</Avatar>}
                          title={
                            <Space>
                              <Text strong>{item.reviewer}</Text>
                              <Tag color={item.type === "Risk" ? "error" : "blue"}>{item.type}</Tag>
                              <Text style={{ color: "#8c8c8c", fontSize: 12 }}>{item.date}</Text>
                            </Space>
                          }
                          description={item.comment}
                        />
                      </List.Item>
                    )}
                  />
                </div>
              ),
            },
            {
              key: "reports",
              label: `Status Reports (${project.statusReports.length})`,
              children: (
                <div>
                  {project.statusReports.length === 0 ? (
                    <Alert message="No status reports uploaded yet." type="info" showIcon />
                  ) : (
                    <Timeline
                      items={project.statusReports.map((r) => ({
                        key: r.id,
                        color: "blue",
                        children: (
                          <Space>
                            <FileTextOutlined style={{ color: "#1677ff" }} />
                            <div>
                              <Text strong>{r.fileName}</Text>
                              <Text style={{ color: "#8c8c8c", fontSize: 12, marginLeft: 8 }}>
                                Uploaded by {r.uploadedBy} on {r.date}
                              </Text>
                            </div>
                            <Button size="small" type="link">Download</Button>
                          </Space>
                        ),
                      }))}
                    />
                  )}
                </div>
              ),
            },
          ]}
        />
      </Card>
    </div>
  );
}
