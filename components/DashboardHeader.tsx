import { Bell, Search, User } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

export function DashboardHeader() {
  return (
    <header className="bg-card border-b border-border p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h1 className="text-xl text-primary">Dashboard Overview</h1>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={16} />
            <Input 
              placeholder="Search..." 
              className="pl-10 w-80"
            />
          </div>
          
          <Button variant="outline" size="icon">
            <Bell size={16} />
          </Button>
          
          <div className="flex items-center space-x-2">
            <Avatar>
              <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face" />
              <AvatarFallback>
                <User size={16} />
              </AvatarFallback>
            </Avatar>
            <div className="text-sm">
              <p>Admin User</p>
              <p className="text-muted-foreground text-xs">admin@gdbr.com</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}