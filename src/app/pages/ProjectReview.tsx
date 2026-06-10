import { useState } from "react";
import {
  Typography,
  Card,
  Select,
  Form,
  Input,
  Button,
  Table,
  Tabs,
  Space,
  Tag,
  Row,
  Col,
  Upload,
  List,
  Avatar,
  Alert,
  Divider,
  message,
  Modal,
  DatePicker,
  Radio,
} from "antd";
import {
  PlusOutlined,
  UploadOutlined,
  FileTextOutlined,
  InboxOutlined,
  WarningOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  SendOutlined,
} from "@ant-design/icons";
import { mockProjects, type Risk, type ActionItem, type ReviewComment } from "../data/mockData";
import type { ColumnsType } from "antd/es/table";

const { Title, Text } = Typography;
const { Dragger } = Upload;

export function ProjectReview() {
  const [selectedProject, setSelectedProject] = useState<string>(mockProjects[0]?.id || "");
  const [activeTab, setActiveTab] = useState("status");
  const [riskModal, setRiskModal] = useState(false);
  const [actionModal, setActionModal] = useState(false);
  const [commentModal, setCommentModal] = useState(false);
  const [riskForm] = Form.useForm();
  const [actionForm] = Form.useForm();
  const [commentForm] = Form.useForm();

  const project = mockProjects.find((p) => p.id === selectedProject);
  if (!project) return <Alert type="error" message="Select a project" />;

  const riskColumns: ColumnsType<Risk> = [
    { title: "Description", dataIndex: "description", key: "desc", width: 240 },
    {
      title: "Impact", dataIndex: "impact", key: "impact", width: 90,
      render: (v) => <Tag color={v === "High" ? "error" : v === "Medium" ? "warning" : "default"}>{v}</Tag>,
    },
    { title: "Owner", dataIndex: "owner", key: "owner", width: 130 },
    {
      title: "Status", dataIndex: "status", key: "status", width: 100,
      render: (v) => <Tag color={v === "Open" ? "error" : v === "Mitigated" ? "blue" : "success"}>{v}</Tag>,
    },
    { title: "Mitigation", dataIndex: "mitigation", key: "mitigation" },
    { title: "Raised", dataIndex: "raisedDate", key: "raisedDate", width: 110 },
    {
      title: "", key: "action", width: 80,
      render: () => <Button size="small" type="link">Update</Button>,
    },
  ];

  const actionColumns: ColumnsType<ActionItem> = [
    { title: "Action Item", dataIndex: "description", key: "desc", width: 240 },
    { title: "Owner", dataIndex: "owner", key: "owner", width: 130 },
    { title: "Due Date", dataIndex: "dueDate", key: "dueDate", width: 110 },
    {
      title: "Priority", dataIndex: "priority", key: "priority", width: 90,
      render: (v) => <Tag color={v === "High" ? "error" : v === "Medium" ? "warning" : "default"}>{v}</Tag>,
    },
    {
      title: "Status", dataIndex: "status", key: "status", width: 110,
      render: (v) => (
        <Tag
          color={v === "Closed" ? "success" : v === "In Progress" ? "processing" : "warning"}
          icon={v === "Closed" ? <CheckCircleOutlined /> : <ExclamationCircleOutlined />}
        >
          {v}
        </Tag>
      ),
    },
    {
      title: "", key: "action", width: 80,
      render: () => <Button size="small" type="link">Update</Button>,
    },
  ];

  const handleSaveRisk = async () => {
    try {
      await riskForm.validateFields();
      message.success("Risk logged successfully!");
      setRiskModal(false);
      riskForm.resetFields();
    } catch { /* validation */ }
  };

  const handleSaveAction = async () => {
    try {
      await actionForm.validateFields();
      message.success("Action item added!");
      setActionModal(false);
      actionForm.resetFields();
    } catch { /* validation */ }
  };

  const handleSaveComment = async () => {
    try {
      await commentForm.validateFields();
      message.success("Review comment added!");
      setCommentModal(false);
      commentForm.resetFields();
    } catch { /* validation */ }
  };

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <Title level={3} style={{ margin: 0 }}>Project Review & Governance</Title>
        <Text style={{ color: "#8c8c8c" }}>Status reports, risks, actions, and review comments</Text>
      </div>

      {/* Project Selector */}
      <Card style={{ borderRadius: 12, border: "1px solid #f0f0f0", marginBottom: 16 }}>
        <Row gutter={16} align="middle">
          <Col xs={24} md={10}>
            <Select
              value={selectedProject}
              onChange={setSelectedProject}
              style={{ width: "100%" }}
              size="large"
              showSearch
              options={mockProjects.map((p) => ({
                value: p.id,
                label: `${p.projectId} — ${p.name}`,
              }))}
            />
          </Col>
          <Col>
            <Space>
              <Tag color="blue">{project.projectId}</Tag>
              <Tag color={project.status === "At Risk" ? "error" : "success"}>{project.status}</Tag>
              {project.redFlagged && <Tag color="error" icon={<WarningOutlined />}>Red Flagged</Tag>}
            </Space>
          </Col>
          <Col flex={1} style={{ textAlign: "right" }}>
            <Space>
              <Text style={{ fontSize: 12, color: "#8c8c8c" }}>Next Review:</Text>
              <Text style={{ fontWeight: 600, color: "#1677ff" }}>{project.nextReviewDate}</Text>
            </Space>
          </Col>
        </Row>
      </Card>

      <Card style={{ borderRadius: 12, border: "1px solid #f0f0f0" }}>
        <Tabs
          activeKey={activeTab}
          onChange={setActiveTab}
          tabBarExtraContent={
            activeTab === "risks" ? (
              <Button icon={<PlusOutlined />} type="primary" size="small" onClick={() => setRiskModal(true)}>
                Add Risk
              </Button>
            ) : activeTab === "actions" ? (
              <Button icon={<PlusOutlined />} type="primary" size="small" onClick={() => setActionModal(true)}>
                Add Action
              </Button>
            ) : activeTab === "comments" ? (
              <Button icon={<SendOutlined />} type="primary" size="small" onClick={() => setCommentModal(true)}>
                Add Comment
              </Button>
            ) : null
          }
          items={[
            {
              key: "status",
              label: `Status Reports (${project.statusReports.length})`,
              children: (
                <div>
                  <div style={{ marginBottom: 16 }}>
                    <Dragger
                      accept=".pdf,.docx,.pptx"
                      showUploadList={false}
                      beforeUpload={() => { message.success("Status report uploaded!"); return false; }}
                      style={{ borderRadius: 8 }}
                    >
                      <div style={{ padding: "16px 0" }}>
                        <InboxOutlined style={{ fontSize: 36, color: "#1677ff" }} />
                        <p style={{ fontWeight: 600, marginTop: 8 }}>Upload Project Status Report</p>
                        <p style={{ color: "#8c8c8c", fontSize: 12 }}>PDF, DOCX, PPTX · Max 20MB</p>
                      </div>
                    </Dragger>
                  </div>
                  {project.statusReports.length === 0 ? (
                    <Alert type="info" message="No status reports uploaded yet." showIcon />
                  ) : (
                    <List
                      dataSource={project.statusReports}
                      renderItem={(r) => (
                        <List.Item
                          actions={[
                            <Button type="link" size="small" key="dl">Download</Button>,
                            <Button type="link" danger size="small" key="del">Delete</Button>,
                          ]}
                        >
                          <List.Item.Meta
                            avatar={<Avatar style={{ background: "#e6f4ff" }} icon={<FileTextOutlined style={{ color: "#1677ff" }} />} />}
                            title={r.fileName}
                            description={`Uploaded by ${r.uploadedBy} on ${r.date}`}
                          />
                        </List.Item>
                      )}
                    />
                  )}
                </div>
              ),
            },
            {
              key: "rgy",
              label: "RGY Status",
              children: (
                <div>
                  <Alert
                    type="info"
                    showIcon
                    message="RGY (Red-Green-Yellow) indicators reflect overall health of the project across three dimensions."
                    style={{ marginBottom: 20, borderRadius: 8 }}
                  />
                  <Form layout="vertical">
                    {[
                      { label: "Contract Status", key: "contractStatus", value: project.contractStatus },
                      { label: "Schedule Status", key: "scheduleStatus", value: project.scheduleStatus },
                      { label: "Scope Status", key: "scopeStatus", value: project.scopeStatus },
                    ].map((item) => (
                      <Form.Item key={item.key} label={<Text strong>{item.label}</Text>}>
                        <Radio.Group defaultValue={item.value}>
                          <Radio.Button value="Green" style={{ color: "#52c41a", borderColor: "#52c41a" }}>
                            🟢 Green
                          </Radio.Button>
                          <Radio.Button value="Yellow" style={{ color: "#faad14" }}>
                            🟡 Yellow
                          </Radio.Button>
                          <Radio.Button value="Red" style={{ color: "#ff4d4f" }}>
                            🔴 Red
                          </Radio.Button>
                          <Radio.Button value="NA">⚪ N/A</Radio.Button>
                        </Radio.Group>
                      </Form.Item>
                    ))}
                    <Form.Item label="Red Flag This Project">
                      <Radio.Group defaultValue={project.redFlagged ? "yes" : "no"}>
                        <Radio value="yes"><Text style={{ color: "#ff4d4f" }}>Yes — Flag for manager attention</Text></Radio>
                        <Radio value="no">No</Radio>
                      </Radio.Group>
                    </Form.Item>
                    {project.redFlagged && (
                      <Form.Item label="Red Flag Reason" initialValue={project.redFlagReason} name="redFlagReason">
                        <Input.TextArea rows={3} defaultValue={project.redFlagReason} />
                      </Form.Item>
                    )}
                    <Button type="primary" icon={<CheckCircleOutlined />} onClick={() => message.success("RGY status updated!")}>
                      Save RGY Status
                    </Button>
                  </Form>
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
                  scroll={{ x: 800 }}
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
              label: `Review Comments (${project.reviewComments.length})`,
              children: (
                <List
                  dataSource={project.reviewComments}
                  renderItem={(c) => (
                    <List.Item>
                      <List.Item.Meta
                        avatar={<Avatar style={{ background: "#1677ff" }}>{c.reviewer[0]}</Avatar>}
                        title={
                          <Space>
                            <Text strong>{c.reviewer}</Text>
                            <Tag color={c.type === "Risk" ? "error" : c.type === "Financial" ? "green" : "blue"}>
                              {c.type}
                            </Tag>
                            <Text style={{ color: "#8c8c8c", fontSize: 12 }}>{c.date}</Text>
                          </Space>
                        }
                        description={c.comment}
                      />
                    </List.Item>
                  )}
                />
              ),
            },
          ]}
        />
      </Card>

      {/* Risk Modal */}
      <Modal title="Log New Risk" open={riskModal} onOk={handleSaveRisk} onCancel={() => { setRiskModal(false); riskForm.resetFields(); }} okText="Save Risk">
        <Form form={riskForm} layout="vertical" style={{ marginTop: 16 }}>
          <Form.Item label="Risk Description" name="description" rules={[{ required: true }]}>
            <Input.TextArea rows={3} placeholder="Describe the risk..." />
          </Form.Item>
          <Row gutter={12}>
            <Col span={12}>
              <Form.Item label="Impact" name="impact" rules={[{ required: true }]}>
                <Select options={[{ value: "High" }, { value: "Medium" }, { value: "Low" }]} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Owner" name="owner" rules={[{ required: true }]}>
                <Input placeholder="Risk owner" />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item label="Mitigation Plan" name="mitigation" rules={[{ required: true }]}>
            <Input.TextArea rows={2} placeholder="Mitigation strategy..." />
          </Form.Item>
        </Form>
      </Modal>

      {/* Action Modal */}
      <Modal title="Add Action Item" open={actionModal} onOk={handleSaveAction} onCancel={() => { setActionModal(false); actionForm.resetFields(); }} okText="Add Action">
        <Form form={actionForm} layout="vertical" style={{ marginTop: 16 }}>
          <Form.Item label="Action Description" name="description" rules={[{ required: true }]}>
            <Input.TextArea rows={2} placeholder="Describe the action item..." />
          </Form.Item>
          <Row gutter={12}>
            <Col span={12}>
              <Form.Item label="Owner" name="owner" rules={[{ required: true }]}>
                <Input placeholder="Action owner" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Due Date" name="dueDate" rules={[{ required: true }]}>
                <DatePicker style={{ width: "100%" }} format="YYYY-MM-DD" />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item label="Priority" name="priority" initialValue="Medium">
            <Select options={[{ value: "High" }, { value: "Medium" }, { value: "Low" }]} />
          </Form.Item>
        </Form>
      </Modal>

      {/* Comment Modal */}
      <Modal title="Add Review Comment" open={commentModal} onOk={handleSaveComment} onCancel={() => { setCommentModal(false); commentForm.resetFields(); }} okText="Add Comment">
        <Form form={commentForm} layout="vertical" style={{ marginTop: 16 }}>
          <Form.Item label="Comment Type" name="type" initialValue="General">
            <Select options={[{ value: "General" }, { value: "Risk" }, { value: "Action" }, { value: "Financial" }]} />
          </Form.Item>
          <Form.Item label="Comment" name="comment" rules={[{ required: true }]}>
            <Input.TextArea rows={4} placeholder="Enter your review comment..." />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
