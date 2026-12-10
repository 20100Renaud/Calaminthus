export default function NavButton({
  children,
  active = false,
  size = "mobile",
  className = "",
  type = "button",
  as: Component = "button",
  onClick,
  ...props
}) {
  const sizes = {
    mobile: "px-4 py-3",
    desktop: "px-2 py-2",
    section: "px-2 py-1",
  };

  return (
    <Component
      type={Component === "button" ? type : undefined}
      onClick={onClick}
      className={`
        flex items-center justify-center gap-2
        rounded-xl font-medium text-sm
        transition-colors cursor-pointer
        ${sizes[size]}
        ${
          active
            ? "bg-[#354B38] text-white"
            : "bg-white text-[#354B38] hover:bg-[#E7E8DC]"
        }
        ${className}
      `}
      {...props}
    >
      {children}
    </Component>
  );
}
