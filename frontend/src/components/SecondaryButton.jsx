// SecondaryButton.jsx
export default function SecondaryButton({ icon: Icon, children, type = "button", onClick }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className="w-full flex items-center gap-4 justify-center bg-secondary text-text-main py-4 mb-4 rounded-full hover:bg-[#444] transition cursor-pointer"
    >
      {Icon && <Icon size={20} />} {/* render the icon if it's passed */}
      {children}
    </button>
  );
}
