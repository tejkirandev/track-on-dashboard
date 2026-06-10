import { useState } from "react";
import {
  Typography,
  Card,
  Table,
  Button,
  Select,
  Space,
  Tag,
  Row,
  Col,
  Statistic,
  Alert,
  Progress,
  Tooltip,
} from "antd";
import {
  ClockCircleOutlined,
  DollarOutlined,
  ExclamationCircleOutlined,
  ArrowRightOutlined,
} from "@ant-design/icons";
import { mockProjects, type Milestone } from "../data/mockData";
import { useNavigate } from "react-router";
import type { ColumnsType } from "antd/es/table";

const { Title, Text } = Typography;

function formatCurrency(val: number) {
  if (val >= 1000000) return `₹${(val / 1000000).toFixed(2)}M`;
  if (val >= 1000) return `₹${(val / 1000).toFixed(0)}K`;
  return `₹${val}`;
}

function getDaysOverdue(dueDate: string) {
  const due = new Date(dueDate);
  const today = new Date("2024-06-10");
  const diff = Math.floor((today.getTime() - due.getTime()) / (1000 * 60 * 60 * 24));
  return diff;
}

interface PendingRow extends Milestone {
  sowTitle: string;
  sowNumber: string;
  projectId: string;
  projectName: string;
  projectInternalId: string;
  daysOverdue: number;
}

export function PendingInvoice() {
  const [selectedProject, setSelectedProject] = useState<string>("");
  const navigate = useNavigate();

  const pendingMilestones: PendingRow[] = mockProjects.flatMap((p) =>
    p.sows.flatMap((s) =>
      s.milestones
        .filter((m) => !m.invoiced)
        .map((m) => ({
          ...m,
          sowTitle: s.title,
          sowNumber: s.sowNumber,
          projectId: p.projectId,
          projectName: p.name,
          projectInternalId: p.id,
          daysOverdue: getDaysOverdue(m.dueDate),
        }))
    )
  );

  const filtered = selectedProject
    ? pendingMilestones.filter((m) => m.projectInternalId === selectedProject)
    : pendingMilestones;

  const totalPending = filtered.reduce((s, m) => s + m.paymentAmount, 0);
  const overduePending = filtered.filter((m) => m.daysOverdue > 0);
  const overdueAmount = overduePending.reduce((s, m) => s + m.paymentAmount, 0);

  const columns: ColumnsType<PendingRow> = [
    {
      title: "Milestone", dataIndex: "name", key: "name", width: 200,
      render: (v, r) => (
        <Space direction="vertical" size={0}>
          <Text strong>{v}</Text>
          <Text style={{ fontSize: 11, color: "#8c8c8c" }}>{r.sowNumber} · {r.sowTitle}</Text>
        </Space>
      ),
    },
    {
      title: "Project", key: "project", width: 170,
      render: (_, r) => (
        <Space direction="vertical" size={0}>
          <Tag color="blue" style={{ cursor: "pointer" }} onClick={() => navigate(`/projects/${r.projectInternalId}`)}>
            {r.projectId}
          </Tag>
          <Text style={{ fontSize: 11, color: "#8c8c8c" }}>{r.projectName}</Text>
        </Space>
      ),
    },
    {
      title: "Milestone Status", dataIndex: "status", key: "milestoneStatus", width: 120,
      filters: [
        { text: "Completed", value: "Completed" },
        { text: "Pending", value: "Pending" },
        { text: "Overdue", value: "Overdue" },
      ],
      onFilter: (v, r) => r.status === v,
      render: (v) => (
        <Tag color={v === "Completed" ? "success" : v === "Overdue" ? "error" : "default"}>{v}</Tag>
      ),
    },
    {
      title: "Due Date", dataIndex: "dueDate", key: "dueDate", width: 110,
      sorter: (a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime(),
    },
    {
      title: "Days Overdue", key: "daysOverdue", width: 120,
      sorter: (a, b) => a.daysOverdue - b.daysOverdue,
      render: (_, r) =>
        r.daysOverdue > 0 ? (
          <Tag color="error" icon={<ExclamationCircleOutlined />}>
            {r.daysOverdue} days overdue
          </Tag>
        ) : (
          <Tag color="default">Not yet due</Tag>
        ),
    },
    {
      title: "Pending Amount", dataIndex: "paymentAmount", key: "paymentAmount", width: 140,
      sorter: (a, b) => a.paymentAmount - b.paymentAmount,
      render: (v, r) => (
        <Text strong style={{ color: r.daysOverdue > 0 ? "#ff4d4f" : "#fa8c16" }}>
          {formatCurrency(v)}
        </Text>
      ),
    },
    {
      title: "Action", key: "action", width: 100, fixed: "right",
      render: (_, r) => (
        <Tooltip title="Go to Invoice Tracking">
          <Button
            type="link"
            size="small"
            icon={<ArrowRightOutlined />}
            onClick={() => navigate("/invoices")}
          >
            Invoice
          </Button>
        </Tooltip>
      ),
    },
  ];

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <Title level={3} style={{ margin: 0 }}>Pending Invoice Details</Title>
        <Text style={{ color: "#8c8c8c" }}>Non-invoiced milestones requiring attention</Text>
      </div>

      {overduePending.length > 0 && (
        <Alert
          type="error"
          showIcon
          icon={<ExclamationCircleOutlined />}
          message={`${overduePending.length} milestones are overdue for invoicing`}
          description={`Total overdue amount: ${formatCurrency(overdueAmount)}. These milestones need immediate attention.`}
          style={{ marginBottom: 20, borderRadius: 8 }}
        />
      )}

      {/* Summary */}
      <Row gutter={[16, 16]} style={{ marginBottom: 20 }}>
        <Col xs={12} md={6}>
          <Card style={{ borderRadius: 12, border: "1px solid #f0f0f0" }}>
            <Statistic
              title="Total Pending"
              value={filtered.length}
              prefix={<ClockCircleOutlined />}
              valueStyle={{ color: "#faad14" }}
            />
          </Card>
        </Col>
        <Col xs={12} md={6}>
          <Card style={{ borderRadius: 12, border: "1px solid #fff7e6", background: "#fff7e6" }}>
            <Statistic
              title="Amount Pending"
              value={formatCurrency(totalPending)}
              valueStyle={{ color: "#fa8c16" }}
            />
          </Card>
        </Col>
        <Col xs={12} md={6}>
          <Card style={{ borderRadius: 12, border: "1px solid #fff1f0", background: "#fff1f0" }}>
            <Statistic
              title="Overdue for Invoicing"
              value={overduePending.length}
              valueStyle={{ color: "#ff4d4f" }}
            />
            <Text style={{ fontSize: 12, color: "#ff4d4f" }}>
              {formatCurrency(overdueAmount)} at risk
            </Text>
          </Card>
        </Col>
        <Col xs={12} md={6}>
          <Card style={{ borderRadius: 12, border: "1px solid #f0f0f0" }}>
            <div style={{ marginBottom: 8 }}>
              <Text style={{ color: "#8c8c8c", fontSize: 12 }}>Overdue Rate</Text>
            </div>
            <Progress
              type="circle"
              size={64}
              percent={filtered.length ? Math.round((overduePending.length / filtered.length) * 100) : 0}
              strokeColor="#ff4d4f"
            />
          </Card>
        </Col>
      </Row>

      {/* Project Breakdown */}
      <Card
        title="Pending by Project"
        style={{ borderRadius: 12, border: "1px solid #f0f0f0", marginBottom: 16 }}
        styles={{ body: { padding: "12px 16px" } }}
      >
        <Row gutter={[12, 12]}>
          {mockProjects.map((p) => {
            const projPending = pendingMilestones.filter((m) => m.projectInternalId === p.id);
            if (projPending.length === 0) return null;
            const amt = projPending.reduce((s, m) => s + m.paymentAmount, 0);
            return (
              <Col key={p.id} xs={24} sm={12} md={6}>
                <Card
                  size="small"
                  style={{
                    borderRadius: 8,
                    border: "1px solid #f0f0f0",
                    cursor: "pointer",
                    background: selectedProject === p.id ? "#e6f4ff" : "#fafafa",
                  }}
                  onClick={() => setSelectedProject(selectedProject === p.id ? "" : p.id)}
                >
                  <Tag color="blue" style={{ marginBottom: 4 }}>{p.projectId}</Tag>
                  <div style={{ fontWeight: 700, color: "#fa8c16" }}>{formatCurrency(amt)}</div>
                  <Text style={{ fontSize: 11, color: "#8c8c8c" }}>{projPending.length} milestones</Text>
                </Card>
              </Col>
            );
          })}
        </Row>
      </Card>

      {/* Filter */}
      <Card style={{ borderRadius: 12, border: "1px solid #f0f0f0", marginBottom: 16 }}>
        <Row gutter={16} align="middle">
          <Col xs={24} md={8}>
            <Select
              placeholder="Filter by Project"
              style={{ width: "100%" }}
              allowClear
              showSearch
              value={selectedProject || undefined}
              onChange={(v) => setSelectedProject(v || "")}
              options={mockProjects.map((pp) => ({
                value: pp.id,
                label: `${pp.projectId} — ${pp.name}`,
              }))}
            />
          </Col>
          <Col>
            <Text style={{ color: "#8c8c8c" }}>{filtered.length} pending milestones · {formatCurrency(totalPending)} total</Text>
          </Col>
        </Row>
      </Card>

      <Card style={{ borderRadius: 12, border: "1px solid #f0f0f0" }}>
        <Table
          columns={columns}
          dataSource={filtered}
          rowKey="id"
          scroll={{ x: 1000 }}
          size="small"
          pagination={{ pageSize: 10 }}
          rowClassName={(r) => r.daysOverdue > 0 ? "ant-table-row-danger" : ""}
        />
      </Card>
    </div>
  );
}
