export default function StatCard({ title, value }) {
  return (
    <div className="bg-primary rounded-lg p-6 shadow-lg border border-gray-800 text-center">
      <h3 className="text-gray-400 text-sm font-medium mb-3">{title}</h3>
      <p className="text-white text-4xl font-bold">{value.toLocaleString()}</p>
    </div>
  );
}
