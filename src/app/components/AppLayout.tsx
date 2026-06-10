import { useState } from "react";
import { Layout, Menu, Typography, Avatar, Badge, Space, Button, Dropdown } from "antd";
import {
  DashboardOutlined,
  ProjectOutlined,
  ImportOutlined,
  PlusCircleOutlined,
  FileTextOutlined,
  CheckSquareOutlined,
  DollarOutlined,
  ClockCircleOutlined,
  AuditOutlined,
  WarningOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  BellOutlined,
  UserOutlined,
  LogoutOutlined,
  SettingOutlined,
} from "@ant-design/icons";
import { useNavigate, useLocation } from "react-router";

const { Header, Sider, Content } = Layout;
const { Text } = Typography;

const menuItems = [
  { key: "/", icon: <DashboardOutlined />, label: "Dashboard" },
  { key: "/import", icon: <ImportOutlined />, label: "Project Import" },
  { key: "/create", icon: <PlusCircleOutlined />, label: "Create Project" },
  { key: "/sow", icon: <FileTextOutlined />, label: "SOW Management" },
  { key: "/milestones", icon: <CheckSquareOutlined />, label: "Milestones" },
  { key: "/invoices", icon: <DollarOutlined />, label: "Invoice Tracking" },
  { key: "/pending-invoices", icon: <ClockCircleOutlined />, label: "Pending Invoices" },
  { key: "/review", icon: <AuditOutlined />, label: "Project Review" },
  { key: "/manager-attention", icon: <WarningOutlined />, label: "Manager Attention" },
];

interface AppLayoutProps {
  children: React.ReactNode;
  user: { name: string; email: string; role: string };
  onLogout: () => void;
}

export function AppLayout({ children, user, onLogout }: AppLayoutProps) {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const selectedKey =
    menuItems.find((item) => item.key !== "/" && location.pathname.startsWith(item.key))?.key ||
    (location.pathname === "/" ? "/" : "");

  const userMenuItems = [
    {
      key: "profile",
      icon: <UserOutlined />,
      label: (
        <div>
          <div style={{ fontWeight: 600 }}>{user.name}</div>
          <div style={{ fontSize: 11, color: "#8c8c8c" }}>{user.email}</div>
        </div>
      ),
      disabled: true,
    },
    { type: "divider" as const },
    { key: "settings", icon: <SettingOutlined />, label: "Settings" },
    {
      key: "logout",
      icon: <LogoutOutlined />,
      label: <Text style={{ color: "#ff4d4f" }}>Sign Out</Text>,
      danger: true,
    },
  ];

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider
        trigger={null}
        collapsible
        collapsed={collapsed}
        width={240}
        style={{
          background: "#001529",
          boxShadow: "2px 0 8px rgba(0,0,0,0.15)",
          position: "fixed",
          height: "100vh",
          left: 0,
          top: 0,
          zIndex: 100,
          overflow: "auto",
        }}
      >
        {/* Logo */}
        <div
          style={{
            height: 64,
            display: "flex",
            alignItems: "center",
            justifyContent: collapsed ? "center" : "flex-start",
            padding: collapsed ? 0 : "0 20px",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
            cursor: "pointer",
            flexShrink: 0,
          }}
          onClick={() => navigate("/")}
        >
          <div
            style={{
              width: 34,
              height: 34,
              background: "linear-gradient(135deg, #1677ff, #0958d9)",
              borderRadius: 8,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              boxShadow: "0 2px 8px rgba(22,119,255,0.4)",
            }}
          >
            <ProjectOutlined style={{ color: "white", fontSize: 18 }} />
          </div>
          {!collapsed && (
            <div style={{ marginLeft: 12 }}>
              <Text style={{ color: "white", fontWeight: 700, fontSize: 16, display: "block", lineHeight: 1.2 }}>
                Track-On
              </Text>
              <Text style={{ color: "rgba(255,255,255,0.45)", fontSize: 11 }}>
                Project Intelligence
              </Text>
            </div>
          )}
        </div>

        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[selectedKey]}
          items={menuItems}
          onClick={({ key }) => navigate(key)}
          style={{ borderRight: 0, marginTop: 8, flex: 1 }}
        />

        {/* User panel at bottom of sidebar */}
        {!collapsed && (
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              padding: "12px 16px",
              borderTop: "1px solid rgba(255,255,255,0.08)",
              background: "rgba(0,0,0,0.2)",
            }}
          >
            <Space>
              <Avatar
                size={32}
                style={{ background: "#1677ff", fontSize: 13, flexShrink: 0 }}
              >
                {user.name.charAt(0).toUpperCase()}
              </Avatar>
              <div style={{ minWidth: 0 }}>
                <Text
                  style={{
                    color: "rgba(255,255,255,0.9)",
                    fontSize: 13,
                    fontWeight: 600,
                    display: "block",
                    lineHeight: 1.3,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                    maxWidth: 140,
                  }}
                >
                  {user.name}
                </Text>
                <Text style={{ color: "rgba(255,255,255,0.4)", fontSize: 11 }}>
                  {user.role}
                </Text>
              </div>
            </Space>
          </div>
        )}
      </Sider>

      <Layout style={{ marginLeft: collapsed ? 80 : 240, transition: "margin-left 0.2s" }}>
        <Header
          style={{
            position: "sticky",
            top: 0,
            zIndex: 99,
            background: "#fff",
            padding: "0 24px",
            boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{ fontSize: 18, width: 40, height: 40 }}
          />

          <Space size={12}>
            <Badge count={3} size="small">
              <Button
                type="text"
                icon={<BellOutlined />}
                style={{ fontSize: 18, width: 40, height: 40 }}
              />
            </Badge>

            <Dropdown
              menu={{
                items: userMenuItems,
                onClick: ({ key }) => {
                  if (key === "logout") onLogout();
                },
              }}
              placement="bottomRight"
              trigger={["click"]}
            >
              <Space style={{ cursor: "pointer", padding: "4px 8px", borderRadius: 8 }}>
                <Avatar style={{ background: "#1677ff", fontSize: 14 }}>
                  {user.name.charAt(0).toUpperCase()}
                </Avatar>
                <div style={{ lineHeight: 1.2 }}>
                  <Text style={{ display: "block", fontWeight: 600, fontSize: 13 }}>
                    {user.name}
                  </Text>
                  <Text style={{ color: "#8c8c8c", fontSize: 11 }}>{user.role}</Text>
                </div>
              </Space>
            </Dropdown>
          </Space>
        </Header>

        <Content
          style={{
            margin: "24px",
            minHeight: "calc(100vh - 112px)",
          }}
        >
          {children}
        </Content>
      </Layout>
    </Layout>
  );
}
