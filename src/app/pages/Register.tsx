import { useState } from "react";
import {
  Form,
  Input,
  Button,
  Typography,
  Select,
  Alert,
  Steps,
  Row,
  Col,
  Checkbox,
  message,
} from "antd";
import {
  UserOutlined,
  LockOutlined,
  MailOutlined,
  ProjectOutlined,
  TeamOutlined,
  CheckCircleOutlined,
  EyeInvisibleOutlined,
  EyeTwoTone,
  ArrowLeftOutlined,
  ArrowRightOutlined,
} from "@ant-design/icons";
import { Link, useNavigate } from "react-router";

const { Title, Text } = Typography;

interface RegisterProps {
  onLogin: (user: { name: string; email: string; role: string }) => void;
}

export function Register({ onLogin }: RegisterProps) {
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();
  const [formData, setFormData] = useState<Record<string, string>>({});
  const navigate = useNavigate();

  const handleNext = async () => {
    try {
      const fields =
        step === 0
          ? ["firstName", "lastName", "email"]
          : ["role", "department", "organization"];
      await form.validateFields(fields);
      const vals = form.getFieldsValue();
      setFormData((prev) => ({ ...prev, ...vals }));
      setStep((s) => s + 1);
    } catch { /* validation */ }
  };

  const handleSubmit = async () => {
    try {
      await form.validateFields();
      setLoading(true);
      await new Promise((r) => setTimeout(r, 1200));
      setLoading(false);
      const vals = form.getFieldsValue();
      onLogin({
        name: `${vals.firstName} ${vals.lastName}`,
        email: vals.email,
        role: vals.role,
      });
      message.success("Account created successfully! Welcome to Track-On.");
      navigate("/");
    } catch { /* validation */ }
  };

  const steps = [
    { title: "Personal Info", icon: <UserOutlined /> },
    { title: "Professional", icon: <TeamOutlined /> },
    { title: "Security", icon: <LockOutlined /> },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #001529 0%, #003a70 50%, #0958d9 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
      }}
    >
      <div
        style={{
          position: "fixed",
          inset: 0,
          backgroundImage:
            "radial-gradient(circle at 80% 20%, rgba(22,119,255,0.15) 0%, transparent 50%), radial-gradient(circle at 20% 80%, rgba(9,88,217,0.2) 0%, transparent 50%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ width: "100%", maxWidth: 500, position: "relative", zIndex: 1 }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div
            style={{
              width: 56,
              height: 56,
              background: "linear-gradient(135deg, #1677ff, #0958d9)",
              borderRadius: 14,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 12,
              boxShadow: "0 8px 32px rgba(22,119,255,0.4)",
            }}
          >
            <ProjectOutlined style={{ fontSize: 28, color: "white" }} />
          </div>
          <Title level={2} style={{ color: "white", margin: 0, fontWeight: 700 }}>
            Track-On
          </Title>
          <Text style={{ color: "rgba(255,255,255,0.6)" }}>Create your account</Text>
        </div>

        {/* Card */}
        <div
          style={{
            background: "rgba(255,255,255,0.97)",
            borderRadius: 20,
            padding: "36px 40px",
            boxShadow: "0 24px 64px rgba(0,0,0,0.35)",
          }}
        >
          <Steps
            current={step}
            items={steps}
            size="small"
            style={{ marginBottom: 32 }}
          />

          <Form form={form} layout="vertical" requiredMark={false}>
            {/* Step 0: Personal */}
            {step === 0 && (
              <>
                <Title level={5} style={{ margin: "0 0 20px", color: "#262626" }}>
                  Personal Information
                </Title>
                <Row gutter={12}>
                  <Col span={12}>
                    <Form.Item
                      label={<Text style={{ fontWeight: 600 }}>First Name</Text>}
                      name="firstName"
                      rules={[{ required: true, message: "Required" }]}
                    >
                      <Input
                        prefix={<UserOutlined style={{ color: "#bfbfbf" }} />}
                        placeholder="Ravi"
                        size="large"
                        style={{ borderRadius: 10 }}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item
                      label={<Text style={{ fontWeight: 600 }}>Last Name</Text>}
                      name="lastName"
                      rules={[{ required: true, message: "Required" }]}
                    >
                      <Input
                        placeholder="Sharma"
                        size="large"
                        style={{ borderRadius: 10 }}
                      />
                    </Form.Item>
                  </Col>
                </Row>
                <Form.Item
                  label={<Text style={{ fontWeight: 600 }}>Email Address</Text>}
                  name="email"
                  rules={[
                    { required: true, message: "Email is required" },
                    { type: "email", message: "Enter a valid email" },
                  ]}
                >
                  <Input
                    prefix={<MailOutlined style={{ color: "#bfbfbf" }} />}
                    placeholder="ravi.sharma@company.com"
                    size="large"
                    style={{ borderRadius: 10 }}
                  />
                </Form.Item>
                <Form.Item
                  label={<Text style={{ fontWeight: 600 }}>Phone Number</Text>}
                  name="phone"
                >
                  <Input
                    placeholder="+91 98765 43210"
                    size="large"
                    style={{ borderRadius: 10 }}
                  />
                </Form.Item>
              </>
            )}

            {/* Step 1: Professional */}
            {step === 1 && (
              <>
                <Title level={5} style={{ margin: "0 0 20px", color: "#262626" }}>
                  Professional Details
                </Title>
                <Form.Item
                  label={<Text style={{ fontWeight: 600 }}>Role</Text>}
                  name="role"
                  rules={[{ required: true, message: "Select your role" }]}
                >
                  <Select
                    placeholder="Select your role"
                    size="large"
                    options={[
                      { value: "PMO Director", label: "PMO Director" },
                      { value: "Delivery Manager", label: "Delivery Manager" },
                      { value: "Project Manager", label: "Project Manager" },
                      { value: "Business Analyst", label: "Business Analyst" },
                      { value: "Finance Controller", label: "Finance Controller" },
                      { value: "Executive Sponsor", label: "Executive Sponsor" },
                    ]}
                  />
                </Form.Item>
                <Form.Item
                  label={<Text style={{ fontWeight: 600 }}>Department</Text>}
                  name="department"
                  rules={[{ required: true, message: "Required" }]}
                >
                  <Select
                    placeholder="Select department"
                    size="large"
                    options={[
                      { value: "PMO", label: "PMO" },
                      { value: "Delivery", label: "Delivery" },
                      { value: "Finance", label: "Finance" },
                      { value: "Sales", label: "Sales & Pre-Sales" },
                      { value: "Technology", label: "Technology" },
                      { value: "Operations", label: "Operations" },
                    ]}
                  />
                </Form.Item>
                <Form.Item
                  label={<Text style={{ fontWeight: 600 }}>Organization</Text>}
                  name="organization"
                  rules={[{ required: true, message: "Required" }]}
                >
                  <Input
                    placeholder="Your company name"
                    size="large"
                    style={{ borderRadius: 10 }}
                  />
                </Form.Item>
                <Form.Item
                  label={<Text style={{ fontWeight: 600 }}>Employee ID</Text>}
                  name="employeeId"
                >
                  <Input
                    placeholder="EMP-12345"
                    size="large"
                    style={{ borderRadius: 10 }}
                  />
                </Form.Item>
              </>
            )}

            {/* Step 2: Security */}
            {step === 2 && (
              <>
                <Title level={5} style={{ margin: "0 0 20px", color: "#262626" }}>
                  Set Password
                </Title>
                <Form.Item
                  label={<Text style={{ fontWeight: 600 }}>Password</Text>}
                  name="password"
                  rules={[
                    { required: true, message: "Password is required" },
                    { min: 8, message: "At least 8 characters" },
                    {
                      pattern: /^(?=.*[A-Z])(?=.*\d)/,
                      message: "Must contain an uppercase letter and a number",
                    },
                  ]}
                >
                  <Input.Password
                    prefix={<LockOutlined style={{ color: "#bfbfbf" }} />}
                    placeholder="Create a strong password"
                    size="large"
                    style={{ borderRadius: 10 }}
                    iconRender={(v) => (v ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
                  />
                </Form.Item>
                <Form.Item
                  label={<Text style={{ fontWeight: 600 }}>Confirm Password</Text>}
                  name="confirmPassword"
                  dependencies={["password"]}
                  rules={[
                    { required: true, message: "Please confirm your password" },
                    ({ getFieldValue }) => ({
                      validator(_, value) {
                        if (!value || getFieldValue("password") === value) {
                          return Promise.resolve();
                        }
                        return Promise.reject("Passwords do not match");
                      },
                    }),
                  ]}
                >
                  <Input.Password
                    prefix={<LockOutlined style={{ color: "#bfbfbf" }} />}
                    placeholder="Repeat your password"
                    size="large"
                    style={{ borderRadius: 10 }}
                    iconRender={(v) => (v ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
                  />
                </Form.Item>

                {/* Password rules hint */}
                <div
                  style={{
                    background: "#f5f5f5",
                    borderRadius: 10,
                    padding: "12px 16px",
                    marginBottom: 20,
                  }}
                >
                  <Text style={{ fontSize: 12, color: "#595959", display: "block", marginBottom: 6 }}>
                    Password requirements:
                  </Text>
                  {[
                    "At least 8 characters",
                    "One uppercase letter (A–Z)",
                    "One number (0–9)",
                  ].map((r) => (
                    <div key={r} style={{ display: "flex", gap: 6, marginBottom: 2 }}>
                      <CheckCircleOutlined style={{ color: "#52c41a", fontSize: 11, marginTop: 2 }} />
                      <Text style={{ fontSize: 12, color: "#8c8c8c" }}>{r}</Text>
                    </div>
                  ))}
                </div>

                <Form.Item
                  name="terms"
                  valuePropName="checked"
                  rules={[
                    {
                      validator: (_, val) =>
                        val
                          ? Promise.resolve()
                          : Promise.reject("You must accept the terms"),
                    },
                  ]}
                >
                  <Checkbox>
                    <Text style={{ fontSize: 13 }}>
                      I agree to the{" "}
                      <Button type="link" style={{ padding: 0, height: "auto", fontSize: 13 }}>
                        Terms of Service
                      </Button>{" "}
                      and{" "}
                      <Button type="link" style={{ padding: 0, height: "auto", fontSize: 13 }}>
                        Privacy Policy
                      </Button>
                    </Text>
                  </Checkbox>
                </Form.Item>
              </>
            )}

            {/* Navigation */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: 8,
              }}
            >
              {step > 0 ? (
                <Button
                  icon={<ArrowLeftOutlined />}
                  onClick={() => setStep((s) => s - 1)}
                  size="large"
                  style={{ borderRadius: 10 }}
                >
                  Back
                </Button>
              ) : (
                <div />
              )}

              {step < 2 ? (
                <Button
                  type="primary"
                  onClick={handleNext}
                  size="large"
                  style={{ borderRadius: 10, fontWeight: 600 }}
                  icon={<ArrowRightOutlined />}
                  iconPosition="end"
                >
                  Continue
                </Button>
              ) : (
                <Button
                  type="primary"
                  onClick={handleSubmit}
                  size="large"
                  loading={loading}
                  style={{
                    borderRadius: 10,
                    height: 48,
                    fontWeight: 600,
                    fontSize: 15,
                    paddingInline: 32,
                  }}
                >
                  Create Account
                </Button>
              )}
            </div>
          </Form>

          <div style={{ textAlign: "center", marginTop: 24 }}>
            <Text style={{ color: "#8c8c8c" }}>Already have an account? </Text>
            <Link to="/login">
              <Text style={{ color: "#1677ff", fontWeight: 600 }}>Sign in</Text>
            </Link>
          </div>
        </div>

        <Text
          style={{
            display: "block",
            textAlign: "center",
            marginTop: 24,
            color: "rgba(255,255,255,0.4)",
            fontSize: 12,
          }}
        >
          © 2024 Track-On PMO Suite · v2.1
        </Text>
      </div>
    </div>
  );
}
