type Props = {
  status: string;
};

export default function ApplicationStatus({
  status,
}: Props) {

  return (
    <div className="rounded-full bg-[#ECF8F1] px-3 py-1 text-[10px] font-black uppercase text-[#0B8F55]">
      {status}
    </div>
  );
}