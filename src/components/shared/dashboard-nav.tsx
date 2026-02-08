import { cn } from '@/lib/utils';
import { Dispatch, SetStateAction } from 'react';
import { NavLink } from 'react-router-dom';


type DashboardNavItemProps = {
  item: {icon: any, url: string, title: string};
  setOpen?: Dispatch<SetStateAction<boolean>>;
};

const DashboardNavItem = ({ item, setOpen }: DashboardNavItemProps) => {

  return (
    <div
      className="space-y-3"
      key={item.url}
      onClickCapture={() => {
        if (setOpen) {
          setOpen(false);
        }
      }}
    >
      <NavLink
        className={({ isActive }) =>
          cn(
            'flex transform items-center rounded-full px-3 py-2 transition-colors duration-300 hover:bg-gray-50 hover:text-gray-500 hover:dark:text-black ',
            isActive && 'bg-gray-50 text-black dark:text-white'
          )
        }
        to={item.url}
        end
      >
        <item.icon className="h-5 w-5" aria-hidden="true" />
        <span className="mx-2 text-sm font-medium">{item.title}</span>
      </NavLink>
    </div>
  );
};

export default function DashboardNav({ items, setOpen ,bottomItems}: 
  { items: {icon: any, url: string, title: string}[],bottomItems: {icon: any, url: string, title: string}[], setOpen?: Dispatch<SetStateAction<boolean>> }) {
  if (!items?.length) {
    return null;
  }

  return (
    <nav className="-mx-3 space-y-6 flex flex-col h-full">
      <div className="flex-1">
        {items.map((item) => (
          <DashboardNavItem key={item.title} item={item} setOpen={setOpen} />
        ))}
      </div>
      {bottomItems && bottomItems.length > 0 && (
        <div className="space-y-3 border-t border-gray-200 pt-3 dark:border-gray-800">
          {bottomItems.map((item) => (
            <DashboardNavItem key={item.title} item={item} setOpen={setOpen} />
          ))}
        </div>
      )}
    </nav>
  );
}
