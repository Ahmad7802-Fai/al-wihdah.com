import DocumentCard from "./document-card";

type Props = {
  items?: any[];

  onDelete?: (
    id: number
  ) => void;
};

export default function DocumentGrid({
  items = [],
  onDelete,
}: Props) {

  return (
    <div className="grid gap-4 lg:grid-cols-3">

      {items.map((item) => (

        <DocumentCard
          key={item.type}
          item={item}
          onDelete={onDelete}
        />

      ))}

    </div>
  );
}