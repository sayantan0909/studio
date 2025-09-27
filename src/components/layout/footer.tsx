import { Phone } from "lucide-react";

export function Footer() {
  const helplines = [
    { name: "KIRAN Mental Health Helpline", number: "1800-599-0019 (24x7, Toll-Free)" },
    { name: "NIMHANS Helpline", number: "080-4611 0007" },
    { name: "AASRA Helpline", number: "+91-98204 66726" },
  ];

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-40 bg-card border-t shadow-sm">
      <div className="container mx-auto px-4 py-3">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground font-semibold">
            Emergency Helplines (India):
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {helplines.map((helpline) => (
              <a 
                key={helpline.name} 
                href={`tel:${helpline.number.split(' ')[0]}`} 
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors group"
              >
                <Phone className="h-4 w-4 flex-shrink-0 group-hover:text-accent" />
                <span className="whitespace-nowrap"><span className="font-medium text-foreground/80">{helpline.name}:</span> {helpline.number}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
