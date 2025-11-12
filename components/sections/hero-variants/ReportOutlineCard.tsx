import { type ReportSection } from './reportOutlineData';
import { DocumentIcon, ChartBarIcon, UsersIcon, DesktopIcon, DatabaseIcon, LightBulbIcon } from './PhoneIcons';

interface ReportOutlineCardProps extends ReportSection {}

const getIcon = (iconType: string, iconColor: string) => {
  const className = `w-5 h-5 xl:w-6 xl:h-6 ${iconColor}`;
  
  switch (iconType) {
    case 'document':
      return <DocumentIcon className={className} />;
    case 'chart':
      return <ChartBarIcon className={className} />;
    case 'users':
      return <UsersIcon className={className} />;
    case 'desktop':
      return <DesktopIcon className={className} />;
    case 'database':
      return <DatabaseIcon className={className} />;
    case 'lightbulb':
      return <LightBulbIcon className={className} />;
    default:
      return <DocumentIcon className={className} />;
  }
};

export function ReportOutlineCard({
  iconType,
  iconColor,
  title,
  description,
}: ReportOutlineCardProps) {
  return (
    <div className="bg-white p-3 xl:p-4 rounded-xl xl:rounded-2xl border border-slate-200/80 shadow-sm hover:border-slate-300 hover:bg-slate-50 transition-all duration-300">
      <div className="flex items-center space-x-3 xl:space-x-4">
        <div className="flex-shrink-0 w-10 h-10 xl:w-12 xl:h-12 flex items-center justify-center bg-slate-100 rounded-lg xl:rounded-xl">
          {getIcon(iconType, iconColor)}
        </div>
        <div>
          <p className="font-semibold text-xs xl:text-sm text-slate-800">{title}</p>
          <p className="text-[10px] xl:text-xs text-slate-500 mt-0.5 xl:mt-1">{description}</p>
        </div>
      </div>
    </div>
  );
}


