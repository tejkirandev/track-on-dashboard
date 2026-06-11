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
  Descriptions,
  Divider,
  message,
  Alert,
} from "antd";
import {
  PlusOutlined,
  UploadOutlined,
  FileTextOutlined,
  EyeOutlined,
  DeleteOutlined,
  InboxOutlined,
} from "@ant-design/icons";
import { mockProjects, type SOW } from "../data/mockData";
import type { ColumnsType } from "antd/es/table";

const { Title, Text } = Typography;
const { Dragger } = Upload;

function formatCurrency(val: number) {
  if (val >= 1000000) return `$${(val / 1000000).toFixed(2)}M`;
  if (val >= 1000) return `$${(val / 1000).toFixed(0)}K`;
  return `$${val}`;
}

interface SOWWithProject extends SOW {
  projectId: string;
  projectName: string;
  projectInternalId: string;
}

export function SOWUpload() {
  const [selectedProject, setSelectedProject] = useState<string>("");
  const [addModal, setAddModal] = useState(false);
  const [viewModal, setViewModal] = useState<SOWWithProject | null>(null);
  const [form] = Form.useForm();

  const allSOWs: SOWWithProject[] = mockProjects.flatMap((p) =>
    p.sows.map((s) => ({
      ...s,
      projectId: p.projectId,
      projectName: p.name,
      projectInternalId: p.id,
    }))
  );

  const filtered = selectedProject
    ? allSOWs.filter((s) => s.projectInternalId === selectedProject)
    : allSOWs;

  const columns: ColumnsType<SOWWithProject> = [
    {
      title: "SOW Number", dataIndex: "sowNumber", key: "sowNumber", width: 140,
      render: (v) => <Tag color="blue">{v}</Tag>,
    },
    { title: "Title", dataIndex: "title", key: "title", width: 200 },
    {
      title: "Project", key: "project", width: 160,
      render: (_, r) => (
        <Space direction="vertical" size={0}>
          <Tag color="geekblue">{r.projectId}</Tag>
          <Text style={{ fontSize: 11, color: "#8c8c8c" }}>{r.projectName}</Text>
        </Space>
      ),
    },
    {
      title: "Contract Value", dataIndex: "contractValue", key: "contractValue", width: 130,
      render: (v) => <Text strong style={{ color: "#1677ff" }}>{formatCurrency(v)}</Text>,
    },
    { title: "Start", dataIndex: "startDate", key: "startDate", width: 100 },
    { title: "End", dataIndex: "endDate", key: "endDate", width: 100 },
    {
      title: "Milestones", key: "milestones", width: 100,
      render: (_, r) => (
        <Tag color="default">{r.milestones.length} total</Tag>
      ),
    },
    {
      title: "File", key: "file", width: 120,
      render: (_, r) =>
        r.fileName ? (
          <Space size={4}>
            <FileTextOutlined style={{ color: "#1677ff" }} />
            <Button type="link" size="small" style={{ padding: 0 }}>Download</Button>
          </Space>
        ) : (
          <Tag color="warning">No file</Tag>
        ),
    },
    {
      title: "Actions", key: "actions", width: 100, fixed: "right",
      render: (_, r) => (
        <Space>
          <Button icon={<EyeOutlined />} size="small" onClick={() => setViewModal(r)} />
          <Button icon={<DeleteOutlined />} size="small" danger />
        </Space>
      ),
    },
  ];

  const handleAdd = async () => {
    try {
      await form.validateFields();
      message.success("SOW added successfully!");
      setAddModal(false);
      form.resetFields();
    } catch {
      // validation errors
    }
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
        <div>
          <Title level={3} style={{ margin: 0 }}>SOW Management</Title>
          <Text style={{ color: "#8c8c8c" }}>Upload and manage Statements of Work</Text>
        </div>
        <Button type="primary" icon={<PlusOutlined />} size="large" onClick={() => setAddModal(true)}>
          Add SOW
        </Button>
      </div>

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
          <Col>
            <Text style={{ color: "#8c8c8c" }}>{filtered.length} SOWs found</Text>
          </Col>
        </Row>
      </Card>

      <Card style={{ borderRadius: 12, border: "1px solid #f0f0f0" }}>
        <Table
          columns={columns}
          dataSource={filtered}
          rowKey="id"
          scroll={{ x: 1000 }}
          pagination={{ pageSize: 10 }}
        />
      </Card>

      {/* Add SOW Modal */}
      <Modal
        title="Add Statement of Work"
        open={addModal}
        onOk={handleAdd}
        onCancel={() => { setAddModal(false); form.resetFields(); }}
        width={680}
        okText="Save SOW"
      >
        <Form form={form} layout="vertical" size="middle" style={{ marginTop: 16 }}>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="Project"
                name="projectId"
                rules={[{ required: true, message: "Select a project" }]}
              >
                <Select
                  placeholder="Select project"
                  options={mockProjects.map((p) => ({
                    value: p.id,
                    label: `${p.projectId} — ${p.name}`,
                  }))}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="SOW Number"
                name="sowNumber"
                rules={[{ required: true, message: "SOW number is required" }]}
              >
                <Input placeholder="SOW-2024-XXX" />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item
                label="SOW Title"
                name="title"
                rules={[{ required: true, message: "Title is required" }]}
              >
                <Input placeholder="Descriptive title for this SOW" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Start Date" name="startDate" rules={[{ required: true }]}>
                <DatePicker style={{ width: "100%" }} format="YYYY-MM-DD" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="End Date" name="endDate" rules={[{ required: true }]}>
                <DatePicker style={{ width: "100%" }} format="YYYY-MM-DD" />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item
                label="Contract Value ($)"
                name="contractValue"
                rules={[{ required: true, message: "Contract value is required" }]}
              >
                <InputNumber
                  style={{ width: "100%" }}
                  min={0}
                  formatter={(v) => `${v}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
                  placeholder="0"
                />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item label="Scope Description" name="scope" rules={[{ required: true }]}>
                <Input.TextArea rows={3} placeholder="Describe the scope of work covered by this SOW..." />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item label="Upload SOW Document">
                <Dragger
                  accept=".pdf,.docx,.doc"
                  showUploadList={false}
                  beforeUpload={() => false}
                  style={{ borderRadius: 8 }}
                >
                  <p><InboxOutlined style={{ fontSize: 32, color: "#1677ff" }} /></p>
                  <p>Click or drag SOW document to upload</p>
                  <p style={{ color: "#8c8c8c", fontSize: 12 }}>PDF, DOCX supported</p>
                </Dragger>
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>

      {/* View SOW Modal */}
      <Modal
        title={
          <Space>
            <FileTextOutlined />
            <span>SOW Details</span>
            <Tag color="blue">{viewModal?.sowNumber}</Tag>
          </Space>
        }
        open={!!viewModal}
        onCancel={() => setViewModal(null)}
        footer={[
          <Button key="close" onClick={() => setViewModal(null)}>Close</Button>,
          <Button key="download" type="primary" icon={<UploadOutlined />}>Download SOW</Button>,
        ]}
        width={640}
      >
        {viewModal && (
          <div>
            <Descriptions bordered size="small" column={2} style={{ marginBottom: 16 }}>
              <Descriptions.Item label="SOW Number">{viewModal.sowNumber}</Descriptions.Item>
              <Descriptions.Item label="Project">{viewModal.projectId}</Descriptions.Item>
              <Descriptions.Item label="Title" span={2}>{viewModal.title}</Descriptions.Item>
              <Descriptions.Item label="Contract Value">
                <Text strong style={{ color: "#1677ff" }}>{formatCurrency(viewModal.contractValue)}</Text>
              </Descriptions.Item>
              <Descriptions.Item label="Upload Date">{viewModal.uploadDate}</Descriptions.Item>
              <Descriptions.Item label="Start Date">{viewModal.startDate}</Descriptions.Item>
              <Descriptions.Item label="End Date">{viewModal.endDate}</Descriptions.Item>
              <Descriptions.Item label="Scope" span={2}>{viewModal.scope}</Descriptions.Item>
            </Descriptions>
            <Divider>Milestones</Divider>
            <Table
              dataSource={viewModal.milestones}
              rowKey="id"
              size="small"
              pagination={false}
              columns={[
                { title: "Milestone", dataIndex: "name", key: "name" },
                { title: "Due Date", dataIndex: "dueDate", key: "dueDate", width: 100 },
                {
                  title: "Amount", dataIndex: "paymentAmount", key: "paymentAmount", width: 120,
                  render: (v) => formatCurrency(v),
                },
                {
                  title: "Status", dataIndex: "status", key: "status", width: 100,
                  render: (v) => (
                    <Tag color={v === "Completed" ? "success" : v === "Overdue" ? "error" : "default"}>{v}</Tag>
                  ),
                },
              ]}
            />
          </div>
        )}
      </Modal>
    </div>
  );
}
