import FilterBar from './FilterBar.jsx';
import ViewSwitcher from './ViewSwitcher.jsx';

export default function Toolbar({ currentFilter, onFilter, currentView, onView, totalDays }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
      <FilterBar currentFilter={currentFilter} onFilter={onFilter} />
      <ViewSwitcher currentView={currentView} onView={onView} />
    </div>
  );
}
