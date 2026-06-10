import { Badge, Tag, Tooltip } from "antd";
import type { RGYStatus } from "../data/mockData";

interface RGYBadgeProps {
  status: RGYStatus;
  label?: string;
  showLabel?: boolean;
}

const config = {
  Red: { color: "#ff4d4f", bg: "#fff1f0", border: "#ffa39e", label: "At Risk" },
  Yellow: { color: "#faad14", bg: "#fffbe6", border: "#ffe58f", label: "Caution" },
  Green: { color: "#52c41a", bg: "#f6ffed", border: "#b7eb8f", label: "On Track" },
  NA: { color: "#8c8c8c", bg: "#fafafa", border: "#d9d9d9", label: "N/A" },
};

export function RGYBadge({ status, label, showLabel = true }: RGYBadgeProps) {
  const c = config[status];
  return (
    <Tooltip title={label || c.label}>
      <Tag
        style={{
          background: c.bg,
          borderColor: c.border,
          color: c.color,
          fontWeight: 600,
          fontSize: 12,
        }}
      >
        <span
          style={{
            display: "inline-block",
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: c.color,
            marginRight: 6,
          }}
        />
        {showLabel ? (label || status) : status}
      </Tag>
    </Tooltip>
  );
}

export function RGYDot({ status }: { status: RGYStatus }) {
  const c = config[status];
  return (
    <Tooltip title={c.label}>
      <Badge
        color={c.color}
        style={{ cursor: "help" }}
      />
    </Tooltip>
  );
}
