type SectionLabelProps = {
  children: React.ReactNode;
};

export default function SectionLabel({
  children,
}: SectionLabelProps) {
  return (
    <p className="text-sm font-semibold uppercase tracking-[0.35em] text-blue-600">
      {children}
    </p>
  );
}