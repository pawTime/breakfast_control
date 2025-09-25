import React, { useState } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Edit, RotateCcw, Plus, Users, Baby } from 'lucide-react';
import { Guest } from '@/types/breakfast';

interface GuestTableProps {
  guests: Guest[];
  onUpdateGuest: (guest: Guest) => void;
}

const GuestTable: React.FC<GuestTableProps> = ({ guests, onUpdateGuest }) => {
  const [editingGuest, setEditingGuest] = useState<Guest | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleEdit = (guest: Guest) => {
    setEditingGuest({ ...guest });
    setIsDialogOpen(true);
  };

  const handleSave = () => {
    if (editingGuest) {
      onUpdateGuest(editingGuest);
      setIsDialogOpen(false);
      setEditingGuest(null);
    }
  };

  const handleReset = (guest: Guest) => {
    const resetGuest = { ...guest, consumed: 0 };
    onUpdateGuest(resetGuest);
  };

  const handleAddConsumption = (guest: Guest) => {
    const updatedGuest = { ...guest, consumed: guest.consumed + 1 };
    onUpdateGuest(updatedGuest);
  };

  const getConsumedBadge = (consumed: number, entitled: number) => {
    if (consumed === 0) {
      return <Badge variant="outline" className="bg-hotel-gray-light text-hotel-gray">Not yet</Badge>;
    }
    if (consumed >= entitled) {
      return <Badge className="bg-hotel-success text-white">Finished</Badge>;
    }
    return <Badge className="bg-hotel-warning text-white">{consumed}/{entitled}</Badge>;
  };

  return (
    <>
      <Card className="shadow-[var(--shadow-card)]">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-hotel-primary" />
            Guest Data ({guests.length})
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-hotel-gray-light/50">
                  <TableHead className="font-semibold">Room</TableHead>
                  <TableHead className="font-semibold">Guest</TableHead>
                  <TableHead className="font-semibold text-center">
                    <div className="flex items-center justify-center gap-1">
                      <Users className="w-4 h-4" />
                      Adult
                    </div>
                  </TableHead>
                  <TableHead className="font-semibold text-center">
                    <div className="flex items-center justify-center gap-1">
                      <Baby className="w-4 h-4" />
                      Child
                    </div>
                  </TableHead>
                  <TableHead className="font-semibold text-center">Status</TableHead>
                  <TableHead className="font-semibold text-center">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {guests.map((guest) => (
                  <TableRow key={guest.id} className="hover:bg-hotel-gray-light/30">
                    <TableCell className="font-medium">{guest.room}</TableCell>
                    <TableCell className="font-medium">{guest.name}</TableCell>
                    <TableCell className="text-center">{guest.adults}</TableCell>
                    <TableCell className="text-center">{guest.children}</TableCell>
                    <TableCell className="text-center">
                      {getConsumedBadge(guest.consumed, guest.entitled)}
                    </TableCell>
                    <TableCell className="text-center">
                      <div className="flex justify-center gap-1">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleEdit(guest)}
                          className="h-8 w-8 p-0"
                        >
                          <Edit className="w-3 h-3" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleAddConsumption(guest)}
                          className="h-8 w-8 p-0 border-hotel-success text-hotel-success hover:bg-hotel-success hover:text-white"
                          disabled={guest.consumed >= guest.entitled}
                        >
                          <Plus className="w-3 h-3" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleReset(guest)}
                          className="h-8 w-8 p-0 border-hotel-warning text-hotel-warning hover:bg-hotel-warning hover:text-white"
                          disabled={guest.consumed === 0}
                        >
                          <RotateCcw className="w-3 h-3" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Edit Guest Data</DialogTitle>
          </DialogHeader>
          {editingGuest && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="room">Room Number</Label>
                <Input
                  id="room"
                  value={editingGuest.room}
                  onChange={(e) => setEditingGuest({ ...editingGuest, room: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="name">Guest Name</Label>
                <Input
                  id="name"
                  value={editingGuest.name}
                  onChange={(e) => setEditingGuest({ ...editingGuest, name: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="adults">Mature</Label>
                  <Input
                    id="adults"
                    type="number"
                    min="0"
                    value={editingGuest.adults}
                    onChange={(e) => setEditingGuest({ ...editingGuest, adults: parseInt(e.target.value) || 0 })}
                  />
                </div>
                <div>
                  <Label htmlFor="children">Children</Label>
                  <Input
                    id="children"
                    type="number"
                    min="0"
                    value={editingGuest.children}
                    onChange={(e) => setEditingGuest({ ...editingGuest, children: parseInt(e.target.value) || 0 })}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="entitled">Breakfast Rights</Label>
                  <Input
                    id="entitled"
                    type="number"
                    min="0"
                    value={editingGuest.entitled}
                    onChange={(e) => setEditingGuest({ ...editingGuest, entitled: parseInt(e.target.value) || 0 })}
                  />
                </div>
                <div>
                  <Label htmlFor="consumed">Already Consumed</Label>
                  <Input
                    id="consumed"
                    type="number"
                    min="0"
                    max={editingGuest.entitled}
                    value={editingGuest.consumed}
                    onChange={(e) => setEditingGuest({ ...editingGuest, consumed: parseInt(e.target.value) || 0 })}
                  />
                </div>
              </div>
              <Button onClick={handleSave} className="w-full">
                Save Changes
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default GuestTable;