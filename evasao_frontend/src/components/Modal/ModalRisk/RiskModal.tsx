import React from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { sortStudents, SortConfig, Student } from "../../../hooks/useStudentSorter";

interface AccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  date: string | null;
  students: Student[];
  riskLevel?: string | null;
}


const AccessModal: React.FC<AccessModalProps> = ({ isOpen, onClose, students = [], riskLevel }) => {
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
          Alunos com o risco <span className="capitalize">{riskLevel}</span>
        </DialogTitle>
      </div>

        {students?.length > 0 ? (
          <div className="overflow-x-auto max-h-[500px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-transparent hover:scrollbar-thumb-gray-400">
            <table className="min-w-full text-white border border-gray-700">
              <thead>
                <tr className="bg-[#0d122b]">
                  <th
                    className="text-left py-2 px-4 border-b border-gray-700 cursor-pointer select-none"
                    onClick={() => handleSort('name')}
                  >
                    Nome {renderSortArrow('name')}
                  </th>
                  <th
                    className="text-left py-2 px-4 border-b border-gray-700 cursor-pointer select-none"
                    onClick={() => handleSort('lastLoginDaysAgo')}
                  >
                    Últ. Login (dias) {renderSortArrow('lastLoginDaysAgo')}
                  </th>
                </tr>
              </thead>
              <tbody>
                {sortedStudents.map((student) => (
                  <tr key={student.id} className="hover:bg-gray-800 transition-colors">
                    <td className="py-2 px-4 border-b border-gray-700">{student.name}</td>
                    <td className="py-2 pl-12 pr-4 border-b border-gray-700 text-left">
                      {student.lastLoginDaysAgo ?? "-"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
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
