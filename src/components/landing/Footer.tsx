export function Footer() {
  return (
    <footer className="relative border-t border-white/5 px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="font-display text-4xl">Uttarakhand<span className="text-gold">.</span></div>
            <div className="text-xs tracking-[0.35em] text-muted-foreground uppercase mt-1">Properties</div>
            <p className="mt-6 max-w-sm text-sm text-muted-foreground leading-relaxed">
              A boutique advisory for premium residential and commercial real estate across Delhi NCR and Uttarakhand.
            </p>
          </div>
          <div>
            <div className="text-xs tracking-[0.3em] uppercase text-gold mb-4">Explore</div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#properties" className="hover:text-gold">Properties</a></li>
              <li><a href="#cities" className="hover:text-gold">Cities</a></li>
              <li><a href="#categories" className="hover:text-gold">Categories</a></li>
              <li><a href="#invest" className="hover:text-gold">Investment</a></li>
            </ul>
          </div>
          <div>
            <div className="text-xs tracking-[0.3em] uppercase text-gold mb-4">Contact</div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>+91 99999 99999</li>
              <li>concierge@uttarakhandproperties.com</li>
              <li>A-14 Rajpur Road, Dehradun</li>
            </ul>
          </div>
        </div>
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/5 pt-6 text-xs text-muted-foreground">
          <div>© {new Date().getFullYear()} Uttarakhand Properties — All rights reserved.</div>
          <div className="font-mono">RERA · UK00123 · DL00456</div>
        </div>
      </div>
    </footer>
  );
}
