import { useEffect, useMemo, useRef } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";
import { TableColumn } from "@/types";
import { useInfiniteTableData } from "@/hooks/useInfiniteTableData";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Card } from "@/components/ui/card";
import TableRow from "./TableRow";

interface TableEditorProps {
  searchQuery?: string;
}

const TABLE_COLUMNS: TableColumn[] = [
  { id: "name", label: "Name", width: 200, editable: true },
  { id: "language", label: "Language", width: 180, editable: true },
  { id: "bio", label: "Biography", width: 400, editable: true },
  { id: "version", label: "Version", width: 180, editable: true, type: "number" },
  { id: "createdAt", label: "Created", width: 120, editable: false },
  { id: "state", label: "State", width: 100, editable: false },
];

const TableEditor: React.FC<TableEditorProps> = ({ searchQuery }) => {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading, isError, error } = useInfiniteTableData(searchQuery);

  const allRows = useMemo(() => {
    return data?.pages?.flatMap((page) => page.data) ?? [];
  }, [data]);

  const parentRef = useRef<HTMLDivElement>(null);

  const rowVirtualizer = useVirtualizer({
    count: hasNextPage ? allRows.length + 1 : allRows.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 60,
    overscan: 5,
  });

  const virtualItems = rowVirtualizer.getVirtualItems();

  useEffect(() => {
    const [lastItem] = [...virtualItems].reverse();

    if (!lastItem) return;

    if (lastItem.index >= allRows.length - 5 && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [allRows.length, hasNextPage, isFetchingNextPage, fetchNextPage, virtualItems]);

  if (isLoading) {
    return (
      <Card className="p-6">
        <div className="space-y-4">
          {Array.from({ length: 10 }, (_, i) => (
            <Skeleton key={i} className="h-12 w-full" />
          ))}
        </div>
      </Card>
    );
  }

  if (isError) {
    return (
      <Card className="p-6">
        <Alert variant="destructive">
          <AlertDescription>Error loading data: {error?.message || "Unknown error"}</AlertDescription>
        </Alert>
      </Card>
    );
  }

  return (
    <Card className="w-full">
      <div className="p-4">
        <div className="mb-4">
          <h2 className="text-2xl font-bold">Table Editor</h2>
          <p className="text-gray-600">
            {allRows.length} records loaded
            {hasNextPage && " (scroll to load more)"}
          </p>
        </div>

        {/* Table Header */}
        <div className="border-b bg-gray-50 p-2">
          <div className="flex">
            {TABLE_COLUMNS.map((column) => (
              <div key={column.id} className="flex-shrink-0 px-4 py-2 font-medium text-left" style={{ width: column.width }}>
                {column.label}
              </div>
            ))}
          </div>
        </div>

        {/* Virtualized Table Body */}
        <div ref={parentRef} className="h-[600px] overflow-auto border">
          <div
            style={{
              height: `${rowVirtualizer.getTotalSize()}px`,
              width: "100%",
              position: "relative",
            }}
          >
            {virtualItems.map((virtualItem) => {
              const isLoaderRow = virtualItem.index > allRows.length - 1;
              const person = allRows[virtualItem.index];

              return (
                <div
                  key={virtualItem.index}
                  className="absolute top-0 left-0 w-full border-b hover:bg-gray-50"
                  style={{
                    height: `${virtualItem.size}px`,
                    transform: `translateY(${virtualItem.start}px)`,
                  }}
                >
                  {isLoaderRow ? (
                    hasNextPage ? (
                      <div className="flex items-center justify-center h-full">
                        <Skeleton className="h-8 w-full mx-4" />
                      </div>
                    ) : null
                  ) : person ? (
                    <TableRow person={person} columns={TABLE_COLUMNS} />
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Card>
  );
};

export default TableEditor;
