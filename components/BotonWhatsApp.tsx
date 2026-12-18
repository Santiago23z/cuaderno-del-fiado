import { buildWhatsAppLink } from "@/lib/whatsapp";

interface BotonWhatsAppProps {
  phone?: string;
  name: string;
  balance: number;
  tiendaNombre: string;
}

export default function BotonWhatsApp({ phone, name, balance, tiendaNombre }: BotonWhatsAppProps) {
  const href = buildWhatsAppLink(phone, name, balance, tiendaNombre);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex min-h-11 items-center justify-center gap-2 rounded-md border-2 px-4 py-3 font-medium text-ink transition-colors hover:bg-[#25D366]/10 motion-reduce:transition-none"
      style={{ borderColor: "#25D366" }}
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="h-5 w-5 shrink-0"
        fill="#25D366"
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.868-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.009-.371-.011-.57-.011-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
        <path d="M12.004 2C6.486 2 2 6.486 2 12.004c0 1.943.542 3.763 1.484 5.312L2 22l4.814-1.46a9.953 9.953 0 0 0 5.19 1.46c5.518 0 10.004-4.486 10.004-10.004C22.008 6.486 17.522 2 12.004 2zm0 18.17a8.14 8.14 0 0 1-4.278-1.21l-.307-.182-3.04.922.936-2.961-.2-.304a8.138 8.138 0 0 1-1.278-4.43c0-4.504 3.663-8.167 8.167-8.167 4.504 0 8.167 3.663 8.167 8.167 0 4.504-3.663 8.165-8.167 8.165z" />
      </svg>
      Cobrar por WhatsApp
    </a>
  );
}
