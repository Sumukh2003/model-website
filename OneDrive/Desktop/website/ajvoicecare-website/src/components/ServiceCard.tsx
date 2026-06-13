interface ServiceCardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
}

export default function ServiceCard({
  title,
  description,
  icon,
}: ServiceCardProps) {
  return (
    <div className="group bg-white border border-slate-200 rounded-2xl p-8 hover:border-[#00C9A7]/60 hover:shadow-md hover:-translate-y-1 transition-all duration-200 cursor-default">
      {icon ? (
        <div className="w-11 h-11 rounded-[10px] bg-[#00C9A7]/10 flex items-center justify-center mb-5 text-[#00A88C]">
          {icon}
        </div>
      ) : (
        <div className="w-11 h-11 rounded-[10px] bg-[#00C9A7]/10 flex items-center justify-center mb-5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#00C9A7]" />
        </div>
      )}
      <h3 className="font-display font-bold text-[18px] text-[#0D1B2A] tracking-tight mb-3">
        {title}
      </h3>
      <p className="text-[14px] text-slate-500 leading-relaxed">
        {description}
      </p>
    </div>
  );
}
