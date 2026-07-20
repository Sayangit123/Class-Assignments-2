import {
  Cloud,
  House,
  MapPinned,
  CalendarDays,
  Settings,
} from "lucide-react";

const Sidebar = () => {
  const menu = [
    { icon: House, label: "Home", active: true },
    { icon: Cloud, label: "Weather" },
    { icon: CalendarDays, label: "Forecast" },
    { icon: MapPinned, label: "Map" },
    { icon: Settings, label: "Settings" },
  ];

  return (
    <aside className="w-24 bg-slate-950 rounded-3xl flex flex-col items-center py-8">

      <div className="w-14 h-14 rounded-2xl bg-sky-600 flex items-center justify-center mb-10">
        <Cloud className="text-white" size={28} />
      </div>

      <div className="flex flex-col gap-8">

        {menu.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.label}
              className={`flex flex-col items-center gap-2 transition ${
                item.active
                  ? "text-sky-400"
                  : "text-slate-500 hover:text-white"
              }`}
            >
              <Icon size={22} />
              <span className="text-xs">{item.label}</span>
            </button>
          );
        })}

      </div>

    </aside>
  );
};

export default Sidebar;