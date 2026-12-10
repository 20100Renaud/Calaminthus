import { Link } from "react-router";

export default function Boutons({
  to,
  children,
  variant = "full",
  className = "",
}) {
  const styles = {
    full: "bg-[#354B38] text-white hover:bg-[#657653]",
    clear: "border border-[#657653] text-[#354B38] hover:bg-[#E7E8DC]",
    full_bright: "bg-[#E7E8DC] text-[#354B38] hover:bg-white transition-colors",
  };

  return (
    <Link
      to={to}
      className={`
        inline-flex items-center justify-center
        px-7 py-3 rounded-full text-sm font-medium
        transition-colors
        ${styles[variant]}
        ${className}
      `}
    >
      {children}
    </Link>
  );
}
