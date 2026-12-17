import { buildWhatsAppLink } from "@/lib/whatsapp";

interface BotonWhatsAppProps {
  phone?: string;
  name: string;
  balance: number;
}

export default function BotonWhatsApp({ phone, name, balance }: BotonWhatsAppProps) {
  const href = buildWhatsAppLink(phone, name, balance);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex min-h-11 items-center justify-center gap-2 rounded-xl border-2 border-abono px-4 py-3 font-medium text-abono-dark transition-colors hover:bg-abono/10 motion-reduce:transition-none"
    >
      Cobrar por WhatsApp
    </a>
  );
}
