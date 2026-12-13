const StatCard = ({ title, value, description, icon: Icon }) => {
  return (
    <div className="rounded-xl border border-white/10 bg-dark-light p-5">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-muted">{title}</p>
        <div className="rounded-lg bg-primary/10 p-3">
          <Icon size={21} className="text-primary" />
        </div>
      </div>

      <h3 className="text-3xl font-bold text-white">{value}</h3>

      <p className="mt-2 text-xs text-muted">{description}</p>
    </div>
  );
};

export default StatCard;
