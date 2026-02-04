export default function PrimaryButton({
  children,
  type = "button",
  onClick,
  disabled = false,
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        w-full
        font-medium
        py-3
        rounded-full
        mb-6
        transition
        text-white
        ${
          disabled
            ? "bg-accent cursor-not-allowed" // your accent color when disabled
            : "bg-primary hover:bg-primary-hover cursor-pointer"
        }
      `}
    >
      {children}
    </button>
  );
}
