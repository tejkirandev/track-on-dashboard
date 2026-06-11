import { Card, Typography, Space } from "antd";
import { ArrowUpOutlined, ArrowDownOutlined } from "@ant-design/icons";

const { Text, Title } = Typography;

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ReactNode;
  iconBg: string;
  trend?: { value: number; positive: boolean };
  prefix?: string;
}

export function StatCard({ title, value, subtitle, icon, iconBg, trend, prefix }: StatCardProps) {
  return (
    <Card
      style={{ borderRadius: 12, border: "1px solid #f0f0f0" }}
      styles={{ body: { padding: "20px 24px" } }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
        <div style={{ flex: 1 }}>
          <Text style={{ color: "#8c8c8c", fontSize: 13, display: "block", marginBottom: 8 }}>
            {title}
          </Text>
          <Title level={3} style={{ margin: 0, lineHeight: 1 }}>
            {prefix && <span style={{ fontSize: 20 }}>{prefix}</span>}
            {value}
          </Title>
          {subtitle && (
            <Text style={{ color: "#8c8c8c", fontSize: 12, marginTop: 4, display: "block" }}>
              {subtitle}
            </Text>
          )}
          {trend && (
            <Space size={4} style={{ marginTop: 8 }}>
              {trend.positive ? (
                <ArrowUpOutlined style={{ color: "#52c41a", fontSize: 12 }} />
              ) : (
                <ArrowDownOutlined style={{ color: "#ff4d4f", fontSize: 12 }} />
              )}
              <Text style={{ color: trend.positive ? "#52c41a" : "#ff4d4f", fontSize: 12 }}>
                {Math.abs(trend.value)}%
              </Text>
              <Text style={{ color: "#8c8c8c", fontSize: 12 }}>vs last month</Text>
            </Space>
          )}
        </div>
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: 12,
            background: iconBg,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 22,
          }}
        >
          {icon}
        </div>
      </div>
    </Card>
  );
}
