export default function PageWrapper({ title, children }) {
  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-6">{title}</h1>
      {children}
    </div>
  );
}
