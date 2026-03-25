interface LoadingProps {
  fullScreen?: boolean;
  size?: "sm" | "md" | "lg";
}

export default function Loading({
  fullScreen = true,
  size = "md",
}: LoadingProps) {
  const sizes = {
    sm: "w-5 h-5 border-2",
    md: "w-8 h-8 border-4",
    lg: "w-12 h-12 border-4",
  };

  const spinner = (
    <div
      className={`animate-spin ${sizes[size]} border-sky-400 border-t-transparent rounded-full`}
    />
  );

  if (fullScreen) {
    return (
      <div className="min-h-[calc(100vh-64px)] bg-sky-50 flex items-center justify-center">
        {spinner}
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center py-12">{spinner}</div>
  );
}
