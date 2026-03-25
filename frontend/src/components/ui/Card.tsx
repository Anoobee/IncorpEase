import type {ReactNode} from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({children, className = ""}: CardProps) {
  return (
    <div className={`bg-white rounded-lg border border-sky-100 ${className}`}>
      {children}
    </div>
  );
}

export function CardHeader({children, className = ""}: CardProps) {
  return (
    <div className={`px-6 py-5 border-b border-sky-50 ${className}`}>
      {children}
    </div>
  );
}

export function CardTitle({children, className = ""}: CardProps) {
  return (
    <h3 className={`text-lg font-semibold text-gray-900 ${className}`}>
      {children}
    </h3>
  );
}

export function CardContent({children, className = ""}: CardProps) {
  return <div className={`px-6 py-5 ${className}`}>{children}</div>;
}

export function CardFooter({children, className = ""}: CardProps) {
  return (
    <div
      className={`px-6 py-4 border-t border-sky-50 bg-sky-50/30 rounded-b-lg ${className}`}
    >
      {children}
    </div>
  );
}
