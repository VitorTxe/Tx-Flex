import React from "react";

interface BrandSymbolProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
}

export function BrandSymbol({ className, ...props }: BrandSymbolProps): React.JSX.Element {
  return (
    <svg viewBox="0 0 256 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className} {...props}>
      <image href="/logo-symbol.svg?v=4" width="256" height="180" />
    </svg>
  );
}

interface BrandProps {
  className?: string;
  badgeSize?: string;
}

export function Brand({ className = "", badgeSize = "size-12" }: BrandProps): React.JSX.Element {
  return (
    <div aria-label="Tx Flex" className={`flex items-center gap-2.5 ${className}`}>
      <span className={`grid ${badgeSize} shrink-0 place-items-center`}>
        <BrandSymbol className="h-auto w-full" />
      </span>
      <p className="text-xl font-black italic leading-none tracking-[-0.05em] text-foreground">
        Tx <span className="text-primary">Flex</span>
      </p>
    </div>
  );
}
