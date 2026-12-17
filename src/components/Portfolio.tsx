'use client'

import { mediaUrl } from '@/lib/media'

const serviceImages = [
  { title: 'Computer setup', description: 'Workstation and computer setup for day-to-day business use.', image: mediaUrl('/images/computer-setup.jpg'), alt: 'A tidy desktop computer setup on a work desk' },
  { title: 'Network installation', description: 'Routers, network cabling, and dependable office connectivity.', image: mediaUrl('/images/network-cabling.jpg'), alt: 'Ethernet network cabling connected to network equipment' },
  { title: 'Hardware repair', description: 'Careful diagnostics and repair for computers and devices.', image: mediaUrl('/images/hardware-repair.jpg'), alt: 'A technician working on computer hardware at a repair bench' },
  { title: 'Workflow dashboard', description: 'Practical digital tools that help teams understand their work.', image: mediaUrl('/images/workflow-dashboard.jpg'), alt: 'A laptop displaying a business analytics dashboard' },
]

export function Portfolio() {
  return (
    <section className="relative bg-background py-20 sm:py-28" aria-label="Portfolio">
      <div className="container mx-auto px-4 sm:px-8 lg:px-12">
        {/* Replace these local image files in public/images when your own photos are ready. */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 sm:gap-6">
          {serviceImages.map((item) => (
            <article key={item.title} className="group overflow-hidden rounded-2xl border border-white/10 bg-card shadow-lg shadow-black/20">
              <div className="aspect-[4/3] overflow-hidden bg-muted">
                <img src={item.image} alt={item.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="text-xl font-bold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
