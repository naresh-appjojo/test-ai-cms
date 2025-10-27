import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const Header = () => {
  return (
    <header className="h-16 bg-[#0F0F0F] border-b border-[#1F1F1F] flex items-center justify-end px-6">
      <div className="flex items-center gap-3">
        <div className="text-right">
          <div className="text-sm font-medium text-white" data-testid="user-name">Admin User</div>
          <div className="text-xs text-gray-400">Administrator</div>
        </div>
        <Avatar className="h-10 w-10">
          <AvatarFallback className="bg-[#8B5CF6] text-white font-semibold">AU</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
};

export default Header;