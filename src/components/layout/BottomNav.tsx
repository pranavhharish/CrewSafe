import React from 'react';
import { Link, useLocation } from 'react-router-dom';

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
}

interface BottomNavProps {
  items: NavItem[];
}

const BottomNav: React.FC<BottomNavProps> = ({ items }) => {
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-neutral-200 md:hidden">
      <ul className="flex items-center justify-around h-16">
        {items.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <li key={item.href} className="flex-1">
              <Link
                to={item.href}
                className={`
                  flex flex-col items-center justify-center h-16 gap-1
                  transition-colors
                  ${
                    isActive
                      ? 'text-primary-600'
                      : 'text-neutral-500 hover:text-primary-600'
                  }
                `}
              >
                <span className="text-xl">{item.icon}</span>
                <span className="text-xs font-medium">{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default BottomNav;
