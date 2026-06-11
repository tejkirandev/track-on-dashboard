import { useState } from "react";
import {
  Typography,
  Card,
  Table,
  Button,
  Select,
  Upload,
  Form,
  Input,
  InputNumber,
  DatePicker,
  Modal,
  Space,
  Tag,
  Row,
  Col,
  Progress,
  Badge,
  Statistic,
  message,
  Divider,
  Alert,
} from "antd";
import {
  PlusOutlined,
  UploadOutlined,
  EditOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  CloseCircleOutlined,
  InboxOutlined,
} from "@ant-design/icons";
import { mockProjects, type Milestone } from "../data/mockData";
import type { ColumnsType } from "antd/es/table";

const { Title, Text } = Typography;
const { Dragger } = Upload;

function formatCurrency(val: number) {
  if (val >= 1000000) return `$${(val / 1000000).toFixed(2)}M`;
  if (val >= 1000) return `$${(val / 1000).toFixed(0)}K`;
  return `$${val}`;
}

interface MilestoneRow extends Milestone {
  sowTitle: string;
  sowNumber: string;
  projectId: string;
  projectName: string;
  projectInternalId: string;
}

export function MilestoneManagement() {
  const [selectedProject, setSelectedProject] = useState<string>("");
  const [addModal, setAddModal] = useState(false);
  const [editModal, setEditModal] = useState<MilestoneRow | null>(null);
  const [uploadModal, setUploadModal] = useState(false);
  const [form] = Form.useForm();
  const [editForm] = Form.useForm();

  const allMilestones: MilestoneRow[] = mockProjects.flatMap((p) =>
    p.sows.flatMap((s) =>
      s.milestones.map((m) => ({
        ...m,
        sowTitle: s.title,
        sowNumber: s.sowNumber,
        projectId: p.projectId,
        projectName: p.name,
        projectInternalId: p.id,
      }))
    )
  );

  const filtered = selectedProject
    ? allMilestones.filter((m) => m.projectInternalId === selectedProject)
    : allMilestones;

  const totalAmount = filtered.reduce((s, m) => s + m.paymentAmount, 0);
  const completedAmount = filtered.filter((m) => m.status === "Completed").reduce((s, m) => s + m.paymentAmount, 0);
  const overdueCount = filtered.filter((m) => m.status === "Overdue").length;

  const columns: ColumnsType<MilestoneRow> = [
    {
      title: "Milestone", dataIndex: "name", key: "name", width: 200,
      render: (v, r) => (
        <Space direction="vertical" size={0}>
          <Text strong>{v}</Text>
          <Text style={{ fontSize: 11, color: "#8c8c8c" }}>{r.sowNumber}</Text>
        </Space>
      ),
    },
    {
      title: "Project", key: "project", width: 160,
      render: (_, r) => (
        <Space direction="vertical" size={0}>
          <Tag color="blue">{r.projectId}</Tag>
          <Text style={{ fontSize: 11, color: "#8c8c8c" }}>{r.projectName}</Text>
        </Space>
      ),
    },
    { title: "Due Date", dataIndex: "dueDate", key: "dueDate", width: 110 },
    {
      title: "Completion Date", dataIndex: "completionDate", key: "completionDate", width: 130,
      render: (v) => v || <Text style={{ color: "#bfbfbf" }}>—</Text>,
    },
    {
      title: "Amount", dataIndex: "paymentAmount", key: "paymentAmount", width: 120,
      render: (v) => <Text strong>{formatCurrency(v)}</Text>,
      sorter: (a, b) => a.paymentAmount - b.paymentAmount,
    },
    {
      title: "Status", dataIndex: "status", key: "status", width: 110,
      filters: [
        { text: "Completed", value: "Completed" },
        { text: "Pending", value: "Pending" },
        { text: "Overdue", value: "Overdue" },
      ],
      onFilter: (v, r) => r.status === v,
      render: (v) => (
        <Tag
          color={v === "Completed" ? "success" : v === "Overdue" ? "error" : "default"}
          icon={
            v === "Completed" ? <CheckCircleOutlined /> :
            v === "Overdue" ? <CloseCircleOutlined /> :
            <ExclamationCircleOutlined />
          }
        >
          {v}
        </Tag>
      ),
    },
    {
      title: "Invoiced", dataIndex: "invoiced", key: "invoiced", width: 90,
      filters: [{ text: "Invoiced", value: true }, { text: "Not Invoiced", value: false }],
      onFilter: (v, r) => r.invoiced === v,
      render: (v, r) =>
        v ? (
          <Badge status="success" text={r.invoiceRef || "Yes"} />
        ) : (
          <Badge status="error" text="No" />
        ),
    },
    {
      title: "Actions", key: "actions", width: 90, fixed: "right",
      render: (_, r) => (
        <Button
          icon={<EditOutlined />}
          size="small"
          onClick={() => {
            setEditModal(r);
            editForm.setFieldsValue({ status: r.status, completionDate: r.completionDate });
          }}
        >
          Update
        </Button>
      ),
    },
  ];

  const handleAdd = async () => {
    try {
      await form.validateFields();
      message.success("Milestone added successfully!");
      setAddModal(false);
      form.resetFields();
    } catch { /* validation */ }
  };

  const handleEdit = async () => {
    try {
      await editForm.validateFields();
      message.success("Milestone updated successfully!");
      setEditModal(null);
      editForm.resetFields();
    } catch { /* validation */ }
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
        <div>
          <Title level={3} style={{ margin: 0 }}>Milestone Management</Title>
          <Text style={{ color: "#8c8c8c" }}>Track and update project milestones</Text>
        </div>
        <Space>
          <Button icon={<UploadOutlined />} onClick={() => setUploadModal(true)}>
            Bulk Upload
          </Button>
          <Button type="primary" icon={<PlusOutlined />} onClick={() => setAddModal(true)}>
            Add Milestone
          </Button>
        </Space>
      </div>

      {/* Summary Stats */}
      <Row gutter={[16, 16]} style={{ marginBottom: 20 }}>
        <Col xs={12} md={6}>
          <Card style={{ borderRadius: 12, border: "1px solid #f0f0f0" }}>
            <Statistic
              title="Total Milestones"
              value={filtered.length}
              valueStyle={{ fontSize: 24 }}
            />
          </Card>
        </Col>
        <Col xs={12} md={6}>
          <Card style={{ borderRadius: 12, border: "1px solid #f0f0f0" }}>
            <Statistic
              title="Completed"
              value={filtered.filter((m) => m.status === "Completed").length}
              valueStyle={{ fontSize: 24, color: "#52c41a" }}
            />
          </Card>
        </Col>
        <Col xs={12} md={6}>
          <Card style={{ borderRadius: 12, border: "1px solid #f0f0f0" }}>
            <Statistic
              title="Overdue"
              value={overdueCount}
              valueStyle={{ fontSize: 24, color: overdueCount > 0 ? "#ff4d4f" : "#52c41a" }}
            />
          </Card>
        </Col>
        <Col xs={12} md={6}>
          <Card style={{ borderRadius: 12, border: "1px solid #f0f0f0" }}>
            <Statistic
              title="Value Achieved"
              value={formatCurrency(completedAmount)}
              suffix={`/ ${formatCurrency(totalAmount)}`}
              valueStyle={{ fontSize: 18, color: "#1677ff" }}
            />
          </Card>
        </Col>
      </Row>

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
              options={mockProjects.map((p) => ({
                value: p.id,
                label: `${p.projectId} — ${p.name}`,
              }))}
            />
          </Col>
          {selectedProject && (
            <Col>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <Progress
                  percent={Math.round((filtered.filter((m) => m.status === "Completed").length / filtered.length) * 100)}
                  size="small"
                  style={{ width: 160 }}
                />
                <Text style={{ fontSize: 12, color: "#8c8c8c" }}>completion</Text>
              </div>
            </Col>
          )}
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
          rowClassName={(r) => r.status === "Overdue" ? "ant-table-row-warning" : ""}
        />
      </Card>

      {/* Add Modal */}
      <Modal
        title="Add Milestone"
        open={addModal}
        onOk={handleAdd}
        onCancel={() => { setAddModal(false); form.resetFields(); }}
        okText="Add Milestone"
      >
        <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
          <Form.Item label="Project" name="projectId" rules={[{ required: true }]}>
            <Select
              options={mockProjects.map((p) => ({ value: p.id, label: `${p.projectId} — ${p.name}` }))}
            />
          </Form.Item>
          <Form.Item label="SOW" name="sowId" rules={[{ required: true }]}>
            <Select placeholder="Select SOW after choosing project" />
          </Form.Item>
          <Form.Item label="Milestone Name" name="name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Row gutter={12}>
            <Col span={12}>
              <Form.Item label="Due Date" name="dueDate" rules={[{ required: true }]}>
                <DatePicker style={{ width: "100%" }} format="YYYY-MM-DD" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Payment Amount ($)" name="paymentAmount" rules={[{ required: true }]}>
                <InputNumber style={{ width: "100%" }} min={0} />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>

      {/* Edit Modal */}
      <Modal
        title={`Update Milestone: ${editModal?.name}`}
        open={!!editModal}
        onOk={handleEdit}
        onCancel={() => { setEditModal(null); editForm.resetFields(); }}
        okText="Update"
      >
        <Form form={editForm} layout="vertical" style={{ marginTop: 16 }}>
          <Form.Item label="Status" name="status" rules={[{ required: true }]}>
            <Select
              options={[
                { value: "Pending", label: "Pending" },
                { value: "Completed", label: "Completed" },
                { value: "Overdue", label: "Overdue" },
              ]}
            />
          </Form.Item>
          <Form.Item label="Completion Date" name="completionDate">
            <DatePicker style={{ width: "100%" }} format="YYYY-MM-DD" />
          </Form.Item>
          <Form.Item label="Notes" name="notes">
            <Input.TextArea rows={3} placeholder="Any notes about this milestone update..." />
          </Form.Item>
        </Form>
      </Modal>

      {/* Bulk Upload Modal */}
      <Modal
        title="Bulk Upload Milestones"
        open={uploadModal}
        onCancel={() => setUploadModal(false)}
        footer={[
          <Button key="cancel" onClick={() => setUploadModal(false)}>Cancel</Button>,
          <Button key="upload" type="primary" icon={<UploadOutlined />}>Upload & Process</Button>,
        ]}
      >
        <Alert
          type="info"
          message="Use the milestone template to upload multiple milestones at once."
          style={{ marginBottom: 16, borderRadius: 8 }}
        />
        <Dragger
          accept=".xlsx,.xls,.csv"
          showUploadList={false}
          beforeUpload={() => false}
          style={{ borderRadius: 8 }}
        >
          <p><InboxOutlined style={{ fontSize: 40, color: "#1677ff" }} /></p>
          <p style={{ fontWeight: 600 }}>Click or drag Excel file to upload</p>
          <p style={{ color: "#8c8c8c", fontSize: 12 }}>Download template for correct format</p>
        </Dragger>
        <Button block style={{ marginTop: 12 }}>Download Milestone Template</Button>
      </Modal>
    </div>
  );
}
