const FILTERS = ['all', 'active', 'completed'];

const FilterBar = ({ current, onChange, counts }) => (
  <div className="filter-bar" role="tablist">
    {FILTERS.map((f) => (
      <button
        key={f}
        role="tab"
        aria-selected={current === f}
        className={`filter-btn ${current === f ? 'filter-btn--active' : ''}`}
        onClick={() => onChange(f)}
      >
        {f.charAt(0).toUpperCase() + f.slice(1)}
        <span className="filter-count">{counts[f]}</span>
      </button>
    ))}
  </div>
);

export default FilterBar;