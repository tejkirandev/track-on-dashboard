import { useState } from "react";
import {
  Form,
  Input,
  Button,
  Checkbox,
  Typography,
  Divider,
  Alert,
  Space,
} from "antd";
import {
  UserOutlined,
  LockOutlined,
  ProjectOutlined,
  EyeInvisibleOutlined,
  EyeTwoTone,
} from "@ant-design/icons";
import { useNavigate, Link } from "react-router";

const { Title, Text } = Typography;

interface LoginForm {
  email: string;
  password: string;
  remember: boolean;
}

const DEMO_USERS = [
  { email: "admin@trackon.com", password: "admin123", role: "PMO Director" },
  { email: "pm@trackon.com", password: "pm123", role: "Project Manager" },
  { email: "manager@trackon.com", password: "mgr123", role: "Delivery Manager" },
];

interface LoginProps {
  onLogin: (user: { name: string; email: string; role: string }) => void;
}

export function Login({ onLogin }: LoginProps) {
  const [form] = Form.useForm();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (values: LoginForm) => {
    setError("");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    const found = DEMO_USERS.find(
      (u) => u.email === values.email && u.password === values.password
    );
    setLoading(false);
    if (found) {
      const name = found.email.split("@")[0].replace(/^\w/, (c) => c.toUpperCase());
      onLogin({ name, email: found.email, role: found.role });
      navigate("/");
    } else {
      setError("Invalid email or password. Try a demo account below.");
    }
  };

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
      {/* Background pattern */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(22,119,255,0.15) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(9,88,217,0.2) 0%, transparent 50%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ width: "100%", maxWidth: 440, position: "relative", zIndex: 1 }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div
            style={{
              width: 64,
              height: 64,
              background: "linear-gradient(135deg, #1677ff, #0958d9)",
              borderRadius: 16,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 16,
              boxShadow: "0 8px 32px rgba(22,119,255,0.4)",
            }}
          >
            <ProjectOutlined style={{ fontSize: 32, color: "white" }} />
          </div>
          <Title level={2} style={{ color: "white", margin: 0, fontWeight: 700 }}>
            Track-On
          </Title>
          <Text style={{ color: "rgba(255,255,255,0.6)", fontSize: 15 }}>
            Project Intelligence Platform
          </Text>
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
          <Title level={4} style={{ margin: "0 0 4px", color: "#262626" }}>
            Welcome back
          </Title>
          <Text style={{ color: "#8c8c8c", display: "block", marginBottom: 28 }}>
            Sign in to your account to continue
          </Text>

          {error && (
            <Alert
              type="error"
              message={error}
              showIcon
              style={{ marginBottom: 20, borderRadius: 8 }}
              closable
              onClose={() => setError("")}
            />
          )}

          <Form form={form} layout="vertical" onFinish={handleSubmit} requiredMark={false}>
            <Form.Item
              label={<Text style={{ fontWeight: 600, color: "#262626" }}>Email Address</Text>}
              name="email"
              rules={[
                { required: true, message: "Email is required" },
                { type: "email", message: "Enter a valid email" },
              ]}
            >
              <Input
                prefix={<UserOutlined style={{ color: "#bfbfbf" }} />}
                placeholder="you@trackon.com"
                size="large"
                style={{ borderRadius: 10 }}
              />
            </Form.Item>

            <Form.Item
              label={<Text style={{ fontWeight: 600, color: "#262626" }}>Password</Text>}
              name="password"
              rules={[{ required: true, message: "Password is required" }]}
            >
              <Input.Password
                prefix={<LockOutlined style={{ color: "#bfbfbf" }} />}
                placeholder="Enter your password"
                size="large"
                style={{ borderRadius: 10 }}
                iconRender={(visible) =>
                  visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
                }
              />
            </Form.Item>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 24,
              }}
            >
              <Form.Item name="remember" valuePropName="checked" noStyle>
                <Checkbox>Remember me</Checkbox>
              </Form.Item>
              <Button type="link" style={{ padding: 0, height: "auto" }}>
                Forgot password?
              </Button>
            </div>

            <Form.Item style={{ marginBottom: 16 }}>
              <Button
                type="primary"
                htmlType="submit"
                block
                size="large"
                loading={loading}
                style={{ borderRadius: 10, height: 48, fontWeight: 600, fontSize: 15 }}
              >
                Sign In
              </Button>
            </Form.Item>
          </Form>

          <div style={{ textAlign: "center", marginBottom: 24 }}>
            <Text style={{ color: "#8c8c8c" }}>Don't have an account? </Text>
            <Link to="/register">
              <Text style={{ color: "#1677ff", fontWeight: 600 }}>Create account</Text>
            </Link>
          </div>

          <Divider style={{ margin: "0 0 20px" }}>
            <Text style={{ color: "#bfbfbf", fontSize: 12 }}>Demo Accounts</Text>
          </Divider>

          <Space direction="vertical" size={8} style={{ width: "100%" }}>
            {DEMO_USERS.map((u) => (
              <div
                key={u.email}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  background: "#f5f5f5",
                  borderRadius: 8,
                  padding: "8px 12px",
                  cursor: "pointer",
                  border: "1px solid #f0f0f0",
                  transition: "background 0.15s",
                }}
                onClick={() => {
                  form.setFieldsValue({ email: u.email, password: u.password });
                }}
              >
                <div>
                  <Text style={{ fontSize: 13, fontWeight: 600, display: "block" }}>
                    {u.role}
                  </Text>
                  <Text style={{ fontSize: 12, color: "#8c8c8c" }}>{u.email}</Text>
                </div>
                <Text style={{ fontSize: 11, color: "#bfbfbf" }}>click to fill</Text>
              </div>
            ))}
          </Space>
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
