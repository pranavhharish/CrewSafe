import React from 'react';
import { Menu, LogOut } from 'lucide-react';
import Button from '../common/Button';

interface HeaderProps {
  title?: string;
  onMenuClick?: () => void;
  onLogout?: () => void;
  userName?: string;
}

const Header: React.FC<HeaderProps> = ({
  title = 'CrewSafe',
  onMenuClick,
  onLogout,
  userName,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-primary-700 text-white shadow-lg">
      <div className="container-primary">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-4">
            {onMenuClick && (
              <button
                onClick={onMenuClick}
                className="p-2 hover:bg-primary-900 rounded-lg transition-colors md:hidden"
                aria-label="Toggle menu"
              >
                <Menu size={24} />
              </button>
            )}
            <h1 className="text-xl font-bold">{title}</h1>
          </div>

          <div className="flex items-center gap-4">
            {userName && <span className="text-sm">{userName}</span>}
            {onLogout && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onLogout}
                icon={<LogOut size={18} />}
                className="text-white hover:bg-primary-900"
              >
                <span className="hidden sm:inline">Logout</span>
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
