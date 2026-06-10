import { useState, useMemo } from "react";
import {
  Typography,
  Input,
  Row,
  Col,
  Card,
  Tag,
  Space,
  Button,
  Select,
  Empty,
  Progress,
  Divider,
  Tooltip,
} from "antd";
import {
  SearchOutlined,
  ProjectOutlined,
  DollarOutlined,
  WarningOutlined,
  CheckCircleOutlined,
  EyeOutlined,
  FilterOutlined,
  TeamOutlined,
  CalendarOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router";
import { mockProjects, type Project } from "../data/mockData";
import { RGYBadge } from "../components/RGYBadge";
import { StatCard } from "../components/StatCard";

const { Title, Text } = Typography;

const statusColors: Record<string, string> = {
  Active: "green",
  "On Hold": "orange",
  Completed: "blue",
  "At Risk": "red",
};

function formatCurrency(val: number) {
  if (val >= 1000000) return `₹${(val / 1000000).toFixed(2)}M`;
  if (val >= 1000) return `₹${(val / 1000).toFixed(0)}K`;
  return `₹${val}`;
}

function ProjectCard({ project }: { project: Project }) {
  const navigate = useNavigate();
  const allMilestones = project.sows.flatMap((s) => s.milestones);
  const totalMilestones = allMilestones.length;
  const completedMilestones = allMilestones.filter((m) => m.status === "Completed").length;
  const completionPct = totalMilestones ? Math.round((completedMilestones / totalMilestones) * 100) : 0;
  const totalInvoiced = project.invoices.filter((i) => i.status === "Yes").reduce((sum, i) => sum + i.amount, 0);
  const totalContractValue = project.sows.reduce((sum, s) => sum + s.contractValue, 0);

  return (
    <Card
      hoverable
      style={{
        borderRadius: 12,
        border: project.redFlagged ? "1.5px solid #ff4d4f" : "1px solid #f0f0f0",
        background: project.redFlagged ? "#fff8f8" : "#fff",
        transition: "all 0.2s",
      }}
      styles={{ body: { padding: 20 } }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4, flexWrap: "wrap" }}>
            <Tag color="blue" style={{ margin: 0 }}>{project.projectId}</Tag>
            <Tag color={statusColors[project.status]} style={{ margin: 0 }}>{project.status}</Tag>
            {project.redFlagged && (
              <Tag icon={<WarningOutlined />} color="error" style={{ margin: 0 }}>Red Flag</Tag>
            )}
          </div>
          <Text
            style={{ fontWeight: 700, fontSize: 15, display: "block", marginBottom: 2 }}
            ellipsis={{ tooltip: project.name }}
          >
            {project.name}
          </Text>
          <Text style={{ color: "#8c8c8c", fontSize: 12 }}>{project.client}</Text>
        </div>
      </div>

      <Divider style={{ margin: "10px 0" }} />

      <Row gutter={[8, 8]} style={{ marginBottom: 12 }}>
        <Col span={12}>
          <Space size={4}>
            <TeamOutlined style={{ color: "#8c8c8c", fontSize: 12 }} />
            <Text style={{ fontSize: 12, color: "#595959" }}>{project.projectManager}</Text>
          </Space>
        </Col>
        <Col span={12}>
          <Space size={4}>
            <CalendarOutlined style={{ color: "#8c8c8c", fontSize: 12 }} />
            <Text style={{ fontSize: 12, color: "#595959" }}>{project.endDate}</Text>
          </Space>
        </Col>
        <Col span={24}>
          <Text style={{ fontSize: 11, color: "#8c8c8c" }}>SOW: {project.sowId}</Text>
        </Col>
      </Row>

      <div style={{ marginBottom: 12 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
          <Text style={{ fontSize: 12, color: "#8c8c8c" }}>Milestone Progress</Text>
          <Text style={{ fontSize: 12, fontWeight: 600 }}>{completedMilestones}/{totalMilestones}</Text>
        </div>
        <Progress
          percent={completionPct}
          size="small"
          strokeColor={completionPct === 100 ? "#52c41a" : completionPct > 50 ? "#1677ff" : "#faad14"}
          showInfo={false}
        />
      </div>

      <Row gutter={8} style={{ marginBottom: 12 }}>
        <Col span={12}>
          <div style={{ background: "#f5f5f5", borderRadius: 8, padding: "8px 10px" }}>
            <Text style={{ fontSize: 11, color: "#8c8c8c", display: "block" }}>Contract Value</Text>
            <Text style={{ fontWeight: 700, fontSize: 13, color: "#262626" }}>
              {formatCurrency(totalContractValue)}
            </Text>
          </div>
        </Col>
        <Col span={12}>
          <div style={{ background: "#f5f5f5", borderRadius: 8, padding: "8px 10px" }}>
            <Text style={{ fontSize: 11, color: "#8c8c8c", display: "block" }}>Total Invoiced</Text>
            <Text style={{ fontWeight: 700, fontSize: 13, color: "#52c41a" }}>
              {formatCurrency(totalInvoiced)}
            </Text>
          </div>
        </Col>
      </Row>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <Space size={4}>
          <Tooltip title="Contract Status">
            <div>
              <Text style={{ fontSize: 11, color: "#8c8c8c", marginRight: 4 }}>C:</Text>
              <RGYBadge status={project.contractStatus} showLabel={false} />
            </div>
          </Tooltip>
          <Tooltip title="Schedule Status">
            <div>
              <Text style={{ fontSize: 11, color: "#8c8c8c", marginRight: 4 }}>S:</Text>
              <RGYBadge status={project.scheduleStatus} showLabel={false} />
            </div>
          </Tooltip>
          <Tooltip title="Scope Status">
            <div>
              <Text style={{ fontSize: 11, color: "#8c8c8c", marginRight: 4 }}>Sc:</Text>
              <RGYBadge status={project.scopeStatus} showLabel={false} />
            </div>
          </Tooltip>
        </Space>
        <Button
          type="primary"
          size="small"
          icon={<EyeOutlined />}
          onClick={() => navigate(`/projects/${project.id}`)}
        >
          View
        </Button>
      </div>
    </Card>
  );
}

export function Dashboard() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [flagFilter, setFlagFilter] = useState<string>("all");

  const filtered = useMemo(() => {
    return mockProjects.filter((p) => {
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        p.projectId.toLowerCase().includes(q) ||
        p.sowId.toLowerCase().includes(q) ||
        p.name.toLowerCase().includes(q) ||
        p.client.toLowerCase().includes(q) ||
        p.projectManager.toLowerCase().includes(q) ||
        p.technology.some((t) => t.toLowerCase().includes(q));
      const matchStatus = statusFilter === "all" || p.status === statusFilter;
      const matchFlag =
        flagFilter === "all" ||
        (flagFilter === "flagged" && p.redFlagged) ||
        (flagFilter === "clean" && !p.redFlagged);
      return matchSearch && matchStatus && matchFlag;
    });
  }, [search, statusFilter, flagFilter]);

  const totalRevenue = mockProjects.reduce((s, p) => s + p.actualRevenue, 0);
  const totalPlanned = mockProjects.reduce((s, p) => s + p.plannedRevenue, 0);
  const redFlagged = mockProjects.filter((p) => p.redFlagged).length;
  const activeProjects = mockProjects.filter((p) => p.status === "Active").length;

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <Title level={3} style={{ margin: 0 }}>Project Dashboard</Title>
        <Text style={{ color: "#8c8c8c" }}>
          Consolidated view of all projects · {mockProjects.length} total projects
        </Text>
      </div>

      {/* Stat Cards */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} lg={6}>
          <StatCard
            title="Total Projects"
            value={mockProjects.length}
            subtitle={`${activeProjects} active`}
            icon={<ProjectOutlined style={{ color: "#1677ff" }} />}
            iconBg="#e6f4ff"
            trend={{ value: 12, positive: true }}
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatCard
            title="Actual Revenue"
            value={formatCurrency(totalRevenue)}
            subtitle={`of ${formatCurrency(totalPlanned)} planned`}
            icon={<DollarOutlined style={{ color: "#52c41a" }} />}
            iconBg="#f6ffed"
            trend={{ value: 8, positive: true }}
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatCard
            title="Red Flagged"
            value={redFlagged}
            subtitle="Needs attention"
            icon={<WarningOutlined style={{ color: "#ff4d4f" }} />}
            iconBg="#fff1f0"
            trend={{ value: 5, positive: false }}
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatCard
            title="On Track"
            value={mockProjects.filter((p) => p.scheduleStatus === "Green").length}
            subtitle="Schedule green"
            icon={<CheckCircleOutlined style={{ color: "#52c41a" }} />}
            iconBg="#f6ffed"
            trend={{ value: 3, positive: true }}
          />
        </Col>
      </Row>

      {/* Search & Filters */}
      <Card
        style={{ borderRadius: 12, marginBottom: 20, border: "1px solid #f0f0f0" }}
        styles={{ body: { padding: "16px 20px" } }}
      >
        <Row gutter={[12, 12]} align="middle">
          <Col xs={24} md={12} lg={10}>
            <Input
              size="large"
              prefix={<SearchOutlined style={{ color: "#8c8c8c" }} />}
              placeholder="Search by Project ID, SOW ID, client, or keywords..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              allowClear
              style={{ borderRadius: 8 }}
            />
          </Col>
          <Col xs={12} md={6} lg={5}>
            <Select
              size="large"
              value={statusFilter}
              onChange={setStatusFilter}
              style={{ width: "100%" }}
              options={[
                { value: "all", label: "All Statuses" },
                { value: "Active", label: "Active" },
                { value: "At Risk", label: "At Risk" },
                { value: "On Hold", label: "On Hold" },
                { value: "Completed", label: "Completed" },
              ]}
            />
          </Col>
          <Col xs={12} md={6} lg={5}>
            <Select
              size="large"
              value={flagFilter}
              onChange={setFlagFilter}
              style={{ width: "100%" }}
              options={[
                { value: "all", label: "All Projects" },
                { value: "flagged", label: "Red Flagged" },
                { value: "clean", label: "Clean" },
              ]}
            />
          </Col>
          <Col xs={24} lg={4} style={{ textAlign: "right" }}>
            <Space>
              <Button icon={<FilterOutlined />} onClick={() => { setSearch(""); setStatusFilter("all"); setFlagFilter("all"); }}>
                Clear
              </Button>
              <Text style={{ color: "#8c8c8c", fontSize: 13 }}>{filtered.length} results</Text>
            </Space>
          </Col>
        </Row>
      </Card>

      {/* Project Grid */}
      {filtered.length === 0 ? (
        <Empty
          description="No projects match your search"
          image={Empty.PRESENTED_IMAGE_SIMPLE}
        />
      ) : (
        <Row gutter={[16, 16]}>
          {filtered.map((project) => (
            <Col key={project.id} xs={24} sm={24} md={12} xl={8} xxl={6}>
              <ProjectCard project={project} />
            </Col>
          ))}
        </Row>
      )}
    </div>
  );
}
