import { Card } from './ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Badge } from './ui/badge';

const tableData = [
  { id: 1, name: 'João Silva', email: 'joao@example.com', status: 'Active', revenue: 'R$ 2.400' },
  { id: 2, name: 'Maria Santos', email: 'maria@example.com', status: 'Active', revenue: 'R$ 1.800' },
  { id: 3, name: 'Pedro Costa', email: 'pedro@example.com', status: 'Inactive', revenue: 'R$ 3.200' },
  { id: 4, name: 'Ana Lima', email: 'ana@example.com', status: 'Active', revenue: 'R$ 1.600' },
  { id: 5, name: 'Carlos Oliveira', email: 'carlos@example.com', status: 'Pending', revenue: 'R$ 2.800' },
];

export function DataTable() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800';
      case 'Inactive': return 'bg-red-100 text-red-800';
      case 'Pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Card className="p-6">
      <h3 className="mb-6">Recent Users</h3>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Revenue</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tableData.map((user) => (
            <TableRow key={user.id}>
              <TableCell>{user.name}</TableCell>
              <TableCell className="text-muted-foreground">{user.email}</TableCell>
              <TableCell>
                <Badge className={getStatusColor(user.status)} variant="secondary">
                  {user.status}
                </Badge>
              </TableCell>
              <TableCell>{user.revenue}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  );
}