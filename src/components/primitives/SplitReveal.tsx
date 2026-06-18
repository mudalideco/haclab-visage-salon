// Simple client-side component
export function SplitReveal({
  children,
  as: Tag = 'span',
  className,
}: {
  children: string;
  as?: keyof JSX.IntrinsicElements;
  className?: string;
}) {
  return <Tag className={className}>{children}</Tag>;
}