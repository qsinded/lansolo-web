// All copy lives here. Everything is taken from the Facebook page
// "CCTV Technician (Lan solo tech)" and its posts.

export const brand = {
  name: 'LAN SOLO TECH',
  tagline: 'Sales and service',
}

export const page = {
  name: 'CCTV Technician (Lan solo tech)',
  facebook: 'https://www.facebook.com/sluggish.brain',
  phone: '0946 987 2454',
  phoneHref: 'tel:+639469872454',
  email: 'heroemiah lanaqui@gmail.com',
  address: 'Dagupan City, Philippines, 2400',
  town: 'Dagupan City, Pangasinan',
  category: 'Home Security Company',
  hours: 'Always open',
}

export const nav = {
  links: [
    { label: 'Services', href: '#services' },
    { label: 'Work', href: '#work' },
    { label: 'How it works', href: '#how' },
    { label: 'FAQ', href: '#faq' },
  ],
  cta: { label: 'Book an installation', href: page.facebook },
}

export const hero = {
  notice: 'Always open. Call 0946 987 2454.',
  title: 'CCTV and aircon installers in Dagupan City',
  description:
    'CCTV, Wi-Fi, solar and aircon installation for homes, shops and offices in Pangasinan. One crew fits and tests the whole job.',
  primary: { label: 'Book an installation', href: page.facebook },
  secondary: { label: 'Call 0946 987 2454', href: page.phoneHref },
  fact: '1.1K followers on Facebook.',
  image: '/work/crew-monitors.jpg',
  imageAlt: 'Installation crew in front of a wall of CCTV monitors',
}

export const services = {
  title: 'What we install',
  description:
    'We supply the units and install them. The same crew runs the cable, mounts the hardware and tests every feed.',
  items: [
    {
      key: 'cctv',
      title: 'CCTV installation',
      description: 'Hikvision cameras, NVR and monitors. We plan the angles, run the cable and test every feed.',
    },
    {
      key: 'wifi',
      title: 'Network and central Wi-Fi',
      description: 'Access points and a central network for homes, shops and offices. Strong signal in every room.',
    },
    {
      key: 'solar',
      title: 'Solar installation',
      description: 'Panels, inverter and wiring, set up to cut the power bill and keep the lights on.',
    },
    {
      key: 'electrical',
      title: 'Electrical installation',
      description: 'New lines, panels, outlets and lights. Safe work and a clean finish.',
    },
    {
      key: 'fiber',
      title: 'Fiber optic',
      description: 'Fiber splicing, termination and testing for fast, stable internet.',
    },
    {
      key: 'aircon',
      title: 'Aircon, split type inverter',
      description: 'Supply and install split-type inverter units. Any brand, for homes and small offices.',
    },
  ],
}

export const work = {
  title: 'Recent installations',
  description: 'Hikvision cameras, monitors and the NVR, fitted and tested.',
  link: { label: 'See more on Facebook', href: page.facebook },
  items: [
    {
      image: '/work/wall-monitors.jpg',
      alt: 'Two CCTV monitors on a wall with the NVR cabinet mounted above them',
    },
    {
      image: '/work/control-desk.jpg',
      alt: 'A monitor showing a 16 channel live view of CCTV cameras',
    },
  ],
}

export const steps = {
  title: 'How a job runs',
  description: 'Three steps, from the first message to the handover.',
  items: [
    {
      title: 'Send a message',
      description: 'Tell us what you need and where. Send photos of the site if you can.',
    },
    {
      title: 'Site check and quote',
      description: 'We look at the place, count the cameras or units, and give you a clear price.',
    },
    {
      title: 'Install and test',
      description: 'We fit, cable and test everything, then show you how to use it on your phone.',
    },
  ],
}


// The three promises on the page banner, in plain words.
export const statement = {
  line: 'One solution. Total satisfaction.',
  description: 'CCTV, Wi-Fi, solar, electrical, fiber and aircon, from one crew in Dagupan City.',
  items: [
    {
      key: 'quality',
      title: 'The work is tested',
      description: 'Every camera feed and every connection is checked before we hand over.',
    },
    {
      key: 'reliable',
      title: 'Someone answers',
      description: 'The phone is open every day of the week, including Sundays.',
    },
    {
      key: 'price',
      title: 'One price after the check',
      description: 'We look at the site first, then give the price. No add-ons after.',
    },
  ],
}

export const faq = {
  title: 'Questions about installation',
  items: [
    {
      q: 'Which areas do you cover?',
      a: 'Dagupan City, Binmaley, Lingayen, Calasiao, San Carlos City and nearby towns in Pangasinan.',
    },
    {
      q: 'Do you sell the cameras and units?',
      a: 'Yes. We are a sales and service shop. We supply Hikvision CCTV, network gear, solar, and split-type inverter aircon of any brand.',
    },
    {
      q: 'Can I watch my cameras on my phone?',
      a: 'Yes. We set up the mobile app and show you how to view live and playback before we leave.',
    },
    {
      q: 'How much does a CCTV package cost?',
      a: 'The price depends on the number of cameras, the cable length and the site. Send a message and we will check the place and quote.',
    },
    {
      q: 'What about the warranty?',
      a: 'The warranty on the unit follows the brand you choose. Ask us for the exact terms before we install, and keep the receipt.',
    },
    {
      q: 'Do you install aircon of any brand?',
      a: 'Yes. Split-type inverter units of any brand, for homes and small offices.',
    },
  ],
}

export const contact = {
  title: 'Book an installation',
  description: 'Send a message or call. We check the site first, then give you the price and the date.',
  call: { label: 'Call 0946 987 2454', href: page.phoneHref },
  message: { label: 'Message on Facebook', href: page.facebook },
  note: 'The Book now button on our Facebook page also works.',
}

export const footer = {
  blurb: 'Sales and service for CCTV, networks, solar, electrical work and aircon.',
  columns: [
    {
      title: 'Visit',
      links: [page.address, page.phone, page.hours],
    },
    {
      title: 'Services',
      links: ['CCTV installation', 'Network and Wi-Fi', 'Solar installation', 'Electrical', 'Fiber optic', 'Aircon'],
    },
    { title: 'Page', links: ['Work', 'How it works', 'FAQ', 'Facebook page'] },
  ],
  legal: `© ${new Date().getFullYear()} LAN SOLO TECH. All rights reserved.`,
}
