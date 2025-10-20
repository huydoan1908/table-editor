import { useState, useEffect, useRef } from "react";
import { Person, TableColumn } from "@/types";
import { useEditingStore } from "@/hooks/useEditingStore";
import { useTableMutations } from "@/hooks/useTableMutations";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Check, X, Edit2 } from "lucide-react";

interface TableCellProps {
  person: Person;
  column: TableColumn;
  value: string | number;
}

const TableCell: React.FC<TableCellProps> = ({ person, column, value }) => {
  const { editingCell, startEditing, stopEditing } = useEditingStore();

  const { updatePerson, isUpdating } = useTableMutations();

  const [localValue, setLocalValue] = useState(String(value));
  const inputRef = useRef<HTMLInputElement>(null);

  const isEditing = (editingCell?.rowId === person.id && editingCell?.column === column.id) || isUpdating;

  useEffect(() => {
    setLocalValue(String(value));
  }, [value]);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleStartEditing = () => {
    if (!column.editable) return;
    startEditing(person.id, column.id, value);
    setLocalValue(String(value));
  };

  const handleSave = async () => {
    try {
      const newValue = column.type === "number" ? parseFloat(localValue) || 0 : localValue;

      updatePerson({
        id: person.id,
        updates: { [column.id]: newValue },
      });

      stopEditing();
    } catch (error) {
      console.error("Failed to save:", error);
    }
  };

  const handleCancel = () => {
    setLocalValue(String(value));
    stopEditing();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSave();
    } else if (e.key === "Escape") {
      handleCancel();
    }
  };

  const formatValue = (val: string | number | undefined) => {
    if (val === undefined || val === null) return "";
    if (column.type === "number") {
      return typeof val === "number" ? val.toFixed(2) : val;
    }
    if (typeof val === "string" && val.length > 100) {
      return val.substring(0, 100) + "...";
    }
    return val;
  };

  if (!column.editable) {
    if (column.id === "state") {
      return <Badge variant={value === "active" ? "default" : "secondary"}>{String(value)}</Badge>;
    }
    return <span className="text-sm">{formatValue(value)}</span>;
  }

  if (isEditing) {
    return (
      <div className="flex items-center gap-2 w-full">
        <Input
          ref={inputRef}
          value={localValue}
          onChange={(e) => {
            setLocalValue(e.target.value);
          }}
          onKeyDown={handleKeyDown}
          onBlur={handleSave}
          className="h-8 text-sm"
          type={column.type === "number" ? "number" : "text"}
        />
        <div className="flex gap-1">
          <Button size="sm" variant="ghost" onClick={handleSave} disabled={isUpdating} className="h-6 w-6 p-0">
            <Check className="h-3 w-3" />
          </Button>
          <Button size="sm" variant="ghost" onClick={handleCancel} disabled={isUpdating} className="h-6 w-6 p-0">
            <X className="h-3 w-3" />
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="group flex items-center justify-between w-full cursor-pointer hover:bg-gray-100 rounded px-2 py-1" onClick={handleStartEditing}>
      <span className="text-sm flex-1">{formatValue(value)}</span>
      <Edit2 className="h-3 w-3 opacity-0 group-hover:opacity-50 ml-2" />
    </div>
  );
};

export default TableCell;
