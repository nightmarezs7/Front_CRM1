function ViewTabs({ activeTab, setActiveTab }) {
  const tabs = ["Kanban", "Liste"];

  return (
    <div className="flex items-center bg-white/10 rounded-full px-4 py-1 gap-1 w-fit">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          className={`px-4 py-1.5 text-sm transition font-medium cursor-pointer ${
            activeTab === tab
              ? "text-white border-b-2 border-white"
              : "text-white/70 hover:text-white"
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}

export default ViewTabs;
