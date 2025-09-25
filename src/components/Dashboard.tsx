import React, { useState, useEffect, useMemo } from 'react';
import { useToast } from '@/hooks/use-toast';
import Header from './Header';
import SearchFilters from './SearchFilters';
import GuestTable from './GuestTable';
import { Guest, FilterType, ExportRange } from '@/types/breakfast';

interface DashboardProps {
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onLogout }) => {
  const { toast } = useToast();
  const [guests, setGuests] = useState<Guest[]>([]);
  const [filters, setFilters] = useState<FilterType>({
    search: '',
    showEntitled: false,
    showConsumed: false
  });

  // Sample data - in real app, this would come from an API
  useEffect(() => {
    const sampleGuests: Guest[] = [
      { id: '1', room: '101', name: 'Budi Santoso', adults: 2, children: 1, entitled: 3, consumed: 2, checkInDate: '2024-01-15' },
      { id: '2', room: '102', name: 'Sari Indah', adults: 1, children: 0, entitled: 1, consumed: 0, checkInDate: '2024-01-15' },
      { id: '3', room: '103', name: 'Ahmad Rahman', adults: 2, children: 2, entitled: 4, consumed: 4, checkInDate: '2024-01-14' },
      { id: '4', room: '201', name: 'Linda Wijaya', adults: 1, children: 1, entitled: 2, consumed: 1, checkInDate: '2024-01-15' },
      { id: '5', room: '202', name: 'David Chen', adults: 2, children: 0, entitled: 2, consumed: 0, checkInDate: '2024-01-16' },
      { id: '6', room: '203', name: 'Maria Santos', adults: 1, children: 0, entitled: 1, consumed: 1, checkInDate: '2024-01-14' },
    ];
    setGuests(sampleGuests);
  }, []);

  // Filter guests based on search and filter criteria
  const filteredGuests = useMemo(() => {
    let result = guests;

    // Search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter(guest => 
        guest.room.toLowerCase().includes(searchLower) || 
        guest.name.toLowerCase().includes(searchLower)
      );
    }

    // Status filters
    if (filters.showEntitled && !filters.showConsumed) {
      result = result.filter(guest => guest.consumed < guest.entitled);
    } else if (filters.showConsumed && !filters.showEntitled) {
      result = result.filter(guest => guest.consumed > 0);
    } else if (filters.showEntitled && filters.showConsumed) {
      result = result.filter(guest => guest.consumed > 0 && guest.consumed < guest.entitled);
    }

    return result;
  }, [guests, filters]);

  const handleRefresh = () => {
    toast({
      title: "Data diperbarui",
      description: "Data tamu telah dimuat ulang",
    });
  };

  const handleExport = (range: ExportRange) => {
    // In real app, this would generate actual CSV
    const csvContent = [
      ['Room', 'Guest', 'Adults', 'Children', 'Entitled', 'Consumed', 'Check In'].join(','),
      ...filteredGuests.map(guest => 
        [guest.room, guest.name, guest.adults, guest.children, guest.entitled, guest.consumed, guest.checkInDate].join(',')
      )
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `breakfast-report-${range.from}-${range.to}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast({
      title: "Ekspor berhasil",
      description: `Laporan periode ${range.from} sampai ${range.to} telah diunduh`,
    });
  };

  const handleUpdateGuest = (updatedGuest: Guest) => {
    setGuests(prev => prev.map(guest => 
      guest.id === updatedGuest.id ? updatedGuest : guest
    ));

    toast({
      title: "Data diperbarui",
      description: `Data untuk kamar ${updatedGuest.room} telah diperbarui`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header
        onRefresh={handleRefresh}
        onExport={handleExport}
        onLogout={onLogout}
      />
      
      <main className="container mx-auto px-4 py-6 space-y-6">
        <SearchFilters
          filters={filters}
          onFiltersChange={setFilters}
        />
        
        <GuestTable
          guests={filteredGuests}
          onUpdateGuest={handleUpdateGuest}
        />
        
        {filteredGuests.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <p className="text-lg">Tidak ada data tamu yang sesuai dengan kriteria pencarian</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;