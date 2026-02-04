export default function Logo({ size = "h-8" }) {
  return (
    <div className="flex justify-center mb-4">
      <img
        src="/logo.svg"
        alt="logo"
        title="Motse Pay"
        className={size}
      />
    </div>
  );
}
