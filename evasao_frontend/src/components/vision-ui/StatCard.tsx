import React from "react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  icon?: React.ReactNode;
  description?: string;
  color?: "primary" | "success" | "warning" | "danger" | "info";
  className?: string;
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon,
  description,
  color = "primary",
  className = ""
}) => {
  // Mapeamento das cores de fundo sólidas
  const iconBgColorMap = {
    primary: "bg-blue-600",
    success: "bg-green-500",
    warning: "bg-yellow-400",
    danger: "bg-red-500",
    info: "bg-sky-500"
  };

  return (
    <Card
      className={cn(
        "flex flex-col rounded-2xl px-[22px] py-[18px] overflow-hidden relative",
        "bg-[linear-gradient(127.09deg,rgba(6,11,40,0.94)_19.41%,rgba(10,14,35,0.49)_76.65%)]",
        "backdrop-blur-[120px] shadow-[0_20px_27px_0_rgba(0,0,0,0.05)]",
        className
      )}
    >
      <div className="flex justify-between items-start">
        <div className="flex flex-col">
          <span className="text-[13px] text-white/70">{title}</span>
          <span className="text-[20px] font-bold leading-tight text-white">
            {value}
          </span>
          {description && (
            <p
              className="text-[13px] mt-[2px]"
              style={{ color: 'rgb(239 68 68 / var(--tw-bg-opacity, 1))' }}
            >
              {description}
            </p>
          )}
        </div>
        {icon && (
          <div
            className={cn(
              "w-12 h-12 flex items-center justify-center rounded-full text-white",
              iconBgColorMap[color] // Agora é fundo sólido
            )}
          >
            <div className="text-[24px]">{icon}</div>
          </div>
        )}
      </div>
    </Card>
  );
};

export default StatCard;
