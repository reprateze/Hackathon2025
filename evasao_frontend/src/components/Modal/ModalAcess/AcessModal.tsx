import React from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { sortStudents, SortConfig, Student } from "../../../hooks/useStudentSorter";

interface AccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  date: string | null;
  students: Student[];
}

const AccessModal: React.FC<AccessModalProps> = ({ isOpen, onClose, date, students = [] }) => {
  const [sortConfig, setSortConfig] = React.useState<SortConfig | undefined>(undefined);

  const handleSort = (key: keyof Student) => {
    if (sortConfig && sortConfig.key === key) {
      setSortConfig({
        key,
        direction: sortConfig.direction === 'asc' ? 'desc' : 'asc',
      });
    } else {
      setSortConfig({ key, direction: 'asc' });
    }
  };

  const renderSortArrow = (columnKey: keyof Student) => {
    if (!sortConfig || sortConfig.key !== columnKey) return null;
    return sortConfig.direction === 'asc' ? '▲' : '▼';
  };

  const sortedStudents = React.useMemo(() => {
    return sortStudents(students, sortConfig);
  }, [students, sortConfig]);

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) {
          setSortConfig(undefined);
          onClose();
        }
      }}
    >
      <DialogContent className="modal-content max-w-[900px] bg-gradient-to-br from-[#0b1437] to-[#060b26] focus:outline-none">
        <div className="mb-4">
          <DialogTitle className="text-white text-2xl text-center">
            Alunos que logaram em <span className="capitalize">{date}</span>
          </DialogTitle>
        </div>

        {students?.length > 0 ? (
          <>
            {/* Cabeçalho */}
            <div className="grid grid-cols-2 bg-[#0d122b] text-white text-left py-2 px-4 border-b border-gray-700 cursor-pointer select-none">
              <div onClick={() => handleSort('name')} className="cursor-pointer flex items-center">
                Nome {renderSortArrow('name')}
              </div>
            <div className="cursor-pointer flex justify-center items-center pr-4">
              Últ. Login (dias) {renderSortArrow('lastLoginDaysAgo')}
            </div>

            </div>

            {/* Lista */}
            <ul className="max-h-[500px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-transparent hover:scrollbar-thumb-gray-400">
              {sortedStudents.map((student) => (
                <li
                  key={student.id}
                  className="grid grid-cols-2 hover:bg-gray-800 transition-colors border-b border-gray-700 py-2 px-4"
                >
                  <div className="font-semibold text-base text-white">{student.name}</div>
                  <div className="text-sm text-gray-300 text-right flex items-center justify-center pr-4">
                    {student.lastLoginDaysAgo ?? "-"}
                  </div>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="text-center text-gray-300">Nenhum aluno encontrado.</p>
        )}

        <div className="flex justify-end mt-4">
          <button onClick={onClose} className="px-4 py-2 bg-blue-500 text-white rounded">
            Fechar
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AccessModal;
