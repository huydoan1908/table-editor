import { Person, TableColumn } from "@/types";
import TableCell from "./TableCell";

interface TableRowProps {
  person: Person;
  columns: TableColumn[];
}

const TableRow: React.FC<TableRowProps> = ({ person, columns }) => {
  return (
    <div className="flex items-center h-full">
      {columns.map((column) => (
        <div key={column.id} className="flex-shrink-0 px-4 py-2" style={{ width: column.width }}>
          <TableCell person={person} column={column} value={person[column.id] ?? ""} />
        </div>
      ))}
    </div>
  );
};

export default TableRow;
