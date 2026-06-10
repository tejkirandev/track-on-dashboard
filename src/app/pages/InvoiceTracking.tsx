import { useState } from "react";
import {
  Typography,
  Card,
  Table,
  Button,
  Select,
  Form,
  Input,
  InputNumber,
  DatePicker,
  Modal,
  Space,
  Tag,
  Row,
  Col,
  Statistic,
  Alert,
  message,
  Progress,
  Divider,
} from "antd";
import {
  PlusOutlined,
  DollarOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  ExclamationCircleOutlined,
  EditOutlined,
} from "@ant-design/icons";
import { mockProjects, type Invoice } from "../data/mockData";
import type { ColumnsType } from "antd/es/table";

const { Title, Text } = Typography;

function formatCurrency(val: number) {
  if (val >= 1000000) return `₹${(val / 1000000).toFixed(2)}M`;
  if (val >= 1000) return `₹${(val / 1000).toFixed(0)}K`;
  return `₹${val}`;
}

interface InvoiceRow extends Invoice {
  projectId: string;
  projectName: string;
  projectInternalId: string;
}

export function InvoiceTracking() {
  const [selectedProject, setSelectedProject] = useState<string>("");
  const [addModal, setAddModal] = useState(false);
  const [editModal, setEditModal] = useState<InvoiceRow | null>(null);
  const [form] = Form.useForm();
  const [editForm] = Form.useForm();
  const [invoiceStatus, setInvoiceStatus] = useState<"Yes" | "No" | "Pending">("Yes");

  const allInvoices: InvoiceRow[] = mockProjects.flatMap((p) =>
    p.invoices.map((inv) => ({
      ...inv,
      projectId: p.projectId,
      projectName: p.name,
      projectInternalId: p.id,
    }))
  );

  const filtered = selectedProject
    ? allInvoices.filter((i) => i.projectInternalId === selectedProject)
    : allInvoices;

  const totalInvoiced = filtered.filter((i) => i.status === "Yes").reduce((s, i) => s + i.amount, 0);
  const totalPending = filtered.filter((i) => i.status === "No" || i.status === "Pending").reduce((s, i) => s + i.amount, 0);
  const invoicedCount = filtered.filter((i) => i.status === "Yes").length;

  const columns: ColumnsType<InvoiceRow> = [
    {
      title: "Invoice #", dataIndex: "invoiceNumber", key: "invoiceNumber", width: 120,
      render: (v) => <Tag color="blue">{v}</Tag>,
    },
    {
      title: "Project", key: "project", width: 160,
      render: (_, r) => (
        <Space direction="vertical" size={0}>
          <Tag color="geekblue">{r.projectId}</Tag>
          <Text style={{ fontSize: 11, color: "#8c8c8c" }}>{r.projectName}</Text>
        </Space>
      ),
    },
    { title: "Milestone", dataIndex: "milestoneName", key: "milestoneName", width: 200 },
    { title: "Invoice Date", dataIndex: "invoiceDate", key: "invoiceDate", width: 110 },
    { title: "Due Date", dataIndex: "dueDate", key: "dueDate", width: 110 },
    {
      title: "Amount", dataIndex: "amount", key: "amount", width: 130,
      sorter: (a, b) => a.amount - b.amount,
      render: (v) => <Text strong style={{ color: "#1677ff" }}>{formatCurrency(v)}</Text>,
    },
    {
      title: "Invoice Status", dataIndex: "status", key: "status", width: 140,
      filters: [
        { text: "Yes", value: "Yes" },
        { text: "No", value: "No" },
        { text: "Pending", value: "Pending" },
      ],
      onFilter: (v, r) => r.status === v,
      render: (v, r) => (
        <Space direction="vertical" size={2}>
          <Tag
            color={v === "Yes" ? "success" : v === "No" ? "error" : "warning"}
            icon={
              v === "Yes" ? <CheckCircleOutlined /> :
              v === "No" ? <CloseCircleOutlined /> :
              <ExclamationCircleOutlined />
            }
          >
            {v === "Yes" ? "Invoiced" : v === "No" ? "Not Invoiced" : "Pending"}
          </Tag>
          {v === "No" && r.reason && (
            <Text style={{ fontSize: 11, color: "#8c8c8c", maxWidth: 180, display: "block" }}>
              {r.reason}
            </Text>
          )}
        </Space>
      ),
    },
    {
      title: "Actions", key: "actions", width: 80, fixed: "right",
      render: (_, r) => (
        <Button
          icon={<EditOutlined />}
          size="small"
          onClick={() => {
            setEditModal(r);
            setInvoiceStatus(r.status as "Yes" | "No" | "Pending");
            editForm.setFieldsValue({ status: r.status, reason: r.reason });
          }}
        />
      ),
    },
  ];

  const handleAdd = async () => {
    try {
      const vals = await form.validateFields();
      if (vals.status === "No" && !vals.reason) {
        form.setFields([{ name: "reason", errors: ["Reason is mandatory when status is 'No'"] }]);
        return;
      }
      message.success("Invoice record added successfully!");
      setAddModal(false);
      form.resetFields();
      setInvoiceStatus("Yes");
    } catch { /* validation */ }
  };

  const handleEdit = async () => {
    try {
      const vals = await editForm.validateFields();
      if (vals.status === "No" && !vals.reason) {
        editForm.setFields([{ name: "reason", errors: ["Reason is mandatory when status is 'No'"] }]);
        return;
      }
      message.success("Invoice updated successfully!");
      setEditModal(null);
      editForm.resetFields();
      setInvoiceStatus("Yes");
    } catch { /* validation */ }
  };

  const InvoiceStatusForm = ({ formInst, onStatusChange }: { formInst: typeof form; onStatusChange: (v: "Yes" | "No" | "Pending") => void }) => (
    <>
      <Form.Item label="Invoice Status" name="status" rules={[{ required: true }]}>
        <Select
          onChange={(v) => onStatusChange(v as "Yes" | "No" | "Pending")}
          options={[
            { value: "Yes", label: "✅ Yes — Invoice raised" },
            { value: "No", label: "❌ No — Invoice not raised" },
            { value: "Pending", label: "⏳ Pending — In progress" },
          ]}
        />
      </Form.Item>
      {invoiceStatus === "No" && (
        <Form.Item
          label="Reason (mandatory for 'No')"
          name="reason"
          rules={[{ required: true, message: "Reason is mandatory when status is No" }]}
        >
          <Input.TextArea
            rows={3}
            placeholder="Explain why the invoice has not been raised..."
          />
        </Form.Item>
      )}
    </>
  );

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
        <div>
          <Title level={3} style={{ margin: 0 }}>Invoice Tracking</Title>
          <Text style={{ color: "#8c8c8c" }}>Track invoice status for all project milestones</Text>
        </div>
        <Button type="primary" icon={<PlusOutlined />} size="large" onClick={() => setAddModal(true)}>
          Add Invoice
        </Button>
      </div>

      <Alert
        type="warning"
        showIcon
        icon={<ExclamationCircleOutlined />}
        message="Mandatory: A reason must be provided whenever invoice status is set to 'No'."
        style={{ marginBottom: 20, borderRadius: 8 }}
      />

      {/* Summary */}
      <Row gutter={[16, 16]} style={{ marginBottom: 20 }}>
        <Col xs={12} md={6}>
          <Card style={{ borderRadius: 12, border: "1px solid #f0f0f0" }}>
            <Statistic
              title="Total Invoices"
              value={filtered.length}
              prefix={<DollarOutlined />}
            />
          </Card>
        </Col>
        <Col xs={12} md={6}>
          <Card style={{ borderRadius: 12, border: "1px solid #f6ffed", background: "#f6ffed" }}>
            <Statistic
              title="Total Invoiced"
              value={formatCurrency(totalInvoiced)}
              valueStyle={{ color: "#52c41a" }}
            />
            <Text style={{ fontSize: 12, color: "#8c8c8c" }}>{invoicedCount} invoices</Text>
          </Card>
        </Col>
        <Col xs={12} md={6}>
          <Card style={{ borderRadius: 12, border: "1px solid #fff7e6", background: "#fff7e6" }}>
            <Statistic
              title="Not Invoiced"
              value={formatCurrency(totalPending)}
              valueStyle={{ color: "#fa8c16" }}
            />
          </Card>
        </Col>
        <Col xs={12} md={6}>
          <Card style={{ borderRadius: 12, border: "1px solid #f0f0f0" }}>
            <div style={{ marginBottom: 8 }}>
              <Text style={{ color: "#8c8c8c", fontSize: 12 }}>Invoice Rate</Text>
            </div>
            <Progress
              type="circle"
              size={64}
              percent={filtered.length ? Math.round((invoicedCount / filtered.length) * 100) : 0}
              strokeColor="#52c41a"
            />
          </Card>
        </Col>
      </Row>

      {/* Filter */}
      <Card style={{ borderRadius: 12, border: "1px solid #f0f0f0", marginBottom: 16 }}>
        <Select
          placeholder="Filter by Project"
          style={{ width: 320 }}
          allowClear
          showSearch
          value={selectedProject || undefined}
          onChange={(v) => setSelectedProject(v || "")}
          options={mockProjects.map((p) => ({
            value: p.id,
            label: `${p.projectId} — ${p.name}`,
          }))}
        />
      </Card>

      <Card style={{ borderRadius: 12, border: "1px solid #f0f0f0" }}>
        <Table
          columns={columns}
          dataSource={filtered}
          rowKey="id"
          scroll={{ x: 1000 }}
          size="small"
          pagination={{ pageSize: 10 }}
          rowClassName={(r) => r.status === "No" ? "ant-table-row-danger" : ""}
        />
      </Card>

      {/* Add Modal */}
      <Modal
        title="Add Invoice Record"
        open={addModal}
        onOk={handleAdd}
        onCancel={() => { setAddModal(false); form.resetFields(); setInvoiceStatus("Yes"); }}
        okText="Save Invoice"
        width={560}
      >
        <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item label="Project" name="projectId" rules={[{ required: true }]}>
                <Select
                  options={mockProjects.map((p) => ({ value: p.id, label: `${p.projectId} — ${p.name}` }))}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Invoice Number" name="invoiceNumber" rules={[{ required: true }]}>
                <Input placeholder="INV-XXX" />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item label="Milestone" name="milestoneName" rules={[{ required: true }]}>
                <Input placeholder="Milestone name" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Invoice Date" name="invoiceDate" rules={[{ required: true }]}>
                <DatePicker style={{ width: "100%" }} format="YYYY-MM-DD" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Due Date" name="dueDate" rules={[{ required: true }]}>
                <DatePicker style={{ width: "100%" }} format="YYYY-MM-DD" />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item label="Amount (₹)" name="amount" rules={[{ required: true }]}>
                <InputNumber style={{ width: "100%" }} min={0} formatter={(v) => `${v}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")} />
              </Form.Item>
            </Col>
          </Row>
          <Divider style={{ margin: "12px 0" }} />
          <InvoiceStatusForm
            formInst={form}
            onStatusChange={(v) => setInvoiceStatus(v)}
          />
        </Form>
      </Modal>

      {/* Edit Modal */}
      <Modal
        title={`Update Invoice: ${editModal?.invoiceNumber}`}
        open={!!editModal}
        onOk={handleEdit}
        onCancel={() => { setEditModal(null); editForm.resetFields(); setInvoiceStatus("Yes"); }}
        okText="Update"
        width={480}
      >
        <Form form={editForm} layout="vertical" style={{ marginTop: 16 }}>
          <InvoiceStatusForm
            formInst={editForm}
            onStatusChange={(v) => setInvoiceStatus(v)}
          />
        </Form>
      </Modal>
    </div>
  );
}
