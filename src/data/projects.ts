export const filters = ['All work', 'Art & Creative Tech', 'Software', 'AI & Data', 'Immersive / XR', 'Research'] as const
export type Filter = (typeof filters)[number]

export type Frame = { id: string; caption: string; src?: string }
export type Project = {
  id: string; name: string; subtitle: string; when: string; where?: string
  tags: Exclude<Filter, 'All work'>[]; intro: string
  notes: { title: string; text: string; emphasis?: string }[]; stack?: string[]; gallery: Frame[]
  links?: { text: string; url: string }[]
}

const frames = (entries: [string, string, string?][]): Frame[] => entries.map(([id, caption, src]) => ({ id, caption, ...(src ? { src } : {}) }))

export const projects: Project[] = [
  {
    id: 'frqncy', name: 'FR:QNCY', subtitle: 'Reimagining Urban Soundscapes', when: '2025–2026', where: 'Malmö & Melbourne',
    tags: ['Art & Creative Tech', 'Immersive / XR', 'AI & Data', 'Research'],
    intro: 'An interactive listening installation about how city sounds shape perception, emotion, and identity.',
    notes: [
      { title: 'Malmö / May–June 2025', text: 'The Malmö iteration used field recordings captured around the city to explore the emotional effects of urban noise and environmental frequencies. The documentation traces the project from recording sessions to a computer vision interface for listening.' },
      { title: 'Melbourne / April–May 2026', text: 'The Melbourne exhibition brought recordings from Lagos and Malmö together with live recordings from Melbourne. Computer vision drives the installation, turning this collection of urban sounds into an interactive listening experience.' },
    ],
    stack: ['Computer vision', 'Field recording', 'Interactive sound'],
    gallery: frames([['011', 'FR:QNCY installation in Melbourne'], ['013', 'Melbourne exhibition documentation'], ['012', 'Melbourne project notes on urban listening'], ['016', 'Field recording on a Malmö train platform'], ['019', 'Recording audio in a Malmö public space'], ['014', 'Co-Creative Sound Mixer showing hand tracking'], ['020', 'Multicolored sound visualization'], ['015', 'Fieldwork in a Malmö park'], ['018', 'Train at a Malmö station'], ['017', 'Field recording in Malmö']]),
    links: [{ text: 'Melbourne exhibition', url: 'https://drive.google.com/file/d/1NQFpE0TWl6JnCxX80-kRfPt7QVYevi8f/view?usp=sharing' }, { text: 'Malmö documentation', url: 'https://docs.google.com/document/d/1pTVBos-rdnv9rUBqQftrOVRqKsQg9PsZyy7UtXUCcAg/edit?usp=sharing' }],
  },
  {
    id: 'afrometrics', name: 'AfroMetrics', subtitle: 'Voice-First Music Reasoning Agent', when: '2025', where: 'Lagos, Nigeria',
    tags: ['Software', 'AI & Data', 'Art & Creative Tech'],
    intro: 'A full-stack, real-time music tracking platform that brings live listening data onto an interactive globe.',
    notes: [
      { title: 'The system', text: 'The platform combines live data from Spotify and Last.fm with an interactive Three.js and WebGL globe. It pairs country-specific generative audio with a spatial audio override engine.' },
      { title: 'In exhibition', text: 'Developed in Lagos in November–December 2025, the system was deployed as a public interactive exhibit. The gallery shows its physical presentation alongside the globe and the listening charts.' },
    ],
    stack: ['Three.js', 'WebGL', 'Spotify', 'Last.fm', 'Generative audio', 'Spatial audio'],
    gallery: frames([['afrometrics-field-notes', 'AfroMetrics live demo with a globe centered on Africa', 'archive/afrometrics-field-notes.png'], ['021', 'AfroMetrics exhibited in a room with multiple displays'], ['024', 'Three.js globe centered on Africa'], ['027', 'Last.fm listening charts for Nigeria'], ['026', 'Alternate view of the public exhibition']]),
    links: [{ text: 'Open the live project', url: 'https://afrometricschart.vercel.app/' }],
  },
  {
    id: 'living-voices', name: 'Living Voices', subtitle: 'Bisi Silva / CCA Lagos Archive Residency', when: '2025', where: 'CCA Lagos',
    tags: ['Art & Creative Tech', 'AI & Data', 'Research'],
    intro: 'An AI voice reconstruction experiment about cultural memory, centered on the voice of the late curator Bisi Silva.',
    notes: [
      { title: 'The archive', text: 'Developed during my archive residency with the Centre for Contemporary Art (CCA) Lagos and Goethe-Institut, Bisi Silva Digital Reimagining explores the intersection of artificial intelligence, cultural memory and archival preservation. The project transforms archival voice recordings of the late Nigerian curator Bisi Silva into an interactive conversational experience, allowing audiences to engage with African contemporary art through a digitally reconstructed voice.', emphasis: 'Bisi Silva Digital Reimagining' },
      { title: 'My contribution', text: 'As a MediaPipe Interaction & AI Developer, I worked on archival audio processing, AI voice synthesis, conversational system development and interactive technology integration. Using ElevenLabs and OpenAI language models, I developed a system that enables real-time spoken interactions with a digital representation of Bisi Silva.' },
      { title: 'Beyond the archive', text: 'The project explores how emerging technologies can transform static archives into interactive cultural experiences. It also raises critical questions about digital identity, consent, authenticity and the ethical implications of reconstructing human voices through artificial intelligence. Rather than replacing the original archive, the work proposes another way of encountering, engaging with and preserving cultural memory.' },
    ],
    stack: ['MediaPipe', 'AI speech synthesis'],
    gallery: frames([['044', 'Visitor viewing materials at CCA Lagos'], ['045', 'Tablet display in the archive exhibition'], ['046', 'Visitors inside the exhibition'], ['043', 'Black-and-white archival photograph'], ['042', 'Map from the project documentation']]),
    links: [{ text: 'Explore Memory Map', url: 'https://memorymap.vercel.app/' }],
  },
  {
    id: 'unseen-scars', name: 'Unseen Scars', subtitle: 'Do We See Their Tears?', when: '2024',
    tags: ['Art & Creative Tech', 'Immersive / XR', 'Research'],
    intro: 'A digital twin XR experience about the impact of the Boko Haram insurgency on communities in northeastern Nigeria.',
    notes: [
      { title: 'Story and place', text: 'The exhibition uses virtual environments to bring attention to the experiences of affected communities. Its documentation includes digital reconstructions, exhibition rooms, and a display bearing the name Amina Ali Nkeki.' },
    ],
    stack: ['Extended reality', 'Digital twin'],
    gallery: frames([['047', 'Dark exhibition space with the name Amina Ali Nkeki'], ['050', 'Unseen Scars exhibition artwork'], ['048', 'Marker in a digitally reconstructed landscape'], ['051', 'Building in the reconstructed environment'], ['049', 'Interior exhibition display'], ['052', 'Amina Ali Nkeki title in the exhibition']]),
    links: [{ text: 'View project documentation', url: 'https://drive.google.com/file/d/154oB3NqKziz4x53_nf_Cu0p5YAIZsIeR/view?usp=sharing' }],
  },
  {
    id: 'next-gen', name: 'Next.Gen', subtitle: 'XR Radiology Simulation', when: '2024',
    tags: ['Software', 'AI & Data', 'Immersive / XR'],
    intro: 'An AI-powered XR training experience that simulates real-time radiology diagnostics.',
    notes: [
      { title: 'Simulation and training', text: 'The virtual environment uses Autogon AI to simulate radiology diagnostics. The project explores accuracy, bias mitigation, and how specialized medical training could be made more accessible in emerging markets.' },
    ],
    stack: ['Autogon AI', 'Extended reality'],
    gallery: frames([['035', 'Virtual radiology simulation and patient model'], ['037', 'Anatomical overlay on the simulated patient'], ['039', 'Virtual examination room and equipment'], ['036', 'Training environment'], ['040', 'Seating inside the virtual facility'], ['038', 'In-world training interface'], ['041', 'Diagnostic interface beside a patient model']]),
    links: [{ text: 'Visit project website', url: 'https://nextgenxr.vzy.io/' }],
  },
  {
    id: 'alter-native', name: 'Alter.Native', subtitle: 'Immersive stories of urban Lagos', when: '2023–2024', where: 'Lagos, Nigeria',
    tags: ['Art & Creative Tech', 'Immersive / XR', 'Research'],
    intro: 'An exhibition of immersive stories about urban and environmental issues in Lagos.',
    notes: [
      { title: 'The city as a setting', text: 'Developed between August 2023 and January 2024, the project explores Lagos through virtual places and street scenes. The portfolio documents several environments, including Broad Street and Alakoro.' },
    ],
    gallery: frames([['031', 'Broad Street virtual environment'], ['034', 'Alakoro virtual environment'], ['030', 'Alter.Native exhibition title in a virtual setting'], ['032', 'Buildings and pedestrians in a digital scene'], ['033', 'Outdoor Lagos scene'], ['029', 'Tree-lined virtual setting'], ['028', 'Alter.Native exhibition graphic']]),
    links: [{ text: 'Goethe-Institut programme', url: 'https://www.goethe.de/ins/ng/en/kul/sup/co9/co9.html' }],
  },
  {
    id: 'ripples', name: 'Ripples and the In-Betweens', subtitle: 'A virtual landscape of African hairstyles', when: '2024',
    tags: ['Art & Creative Tech', 'Immersive / XR', 'Research'],
    intro: 'An immersive exhibition that translates the cultural and historical forms of African hairstyles into a virtual landscape.',
    notes: [
      { title: 'From form to abstraction', text: 'The experience incorporates sculptural hair forms before shifting toward abstraction at the ceiling of the virtual environment.' },
      { title: 'Project support', text: 'Supported by the Goethe-Institut Support and Connect travel grant.' },
    ],
    gallery: frames([['061', 'Braided hairstyle study in profile'], ['063', 'Sculptural figures in a virtual gallery'], ['062', 'Circular ceiling geometry'], ['065', 'Abstract symbols in a circular installation'], ['064', 'Portrait model from the virtual exhibition'], ['066', 'Hanging sculptural detail'], ['067', 'Layered sculpture in the virtual space']]),
  },
  {
    id: 'dorime', name: 'DORIME', subtitle: 'Lagos’ Urban Soundscapes', when: '2024', where: 'Lagos, Nigeria',
    tags: ['Art & Creative Tech', 'Immersive / XR', 'Research'],
    intro: 'An investigation into how noise pollution affects mental health in Lagos, using immersive spatial audio and XR.',
    notes: [
      { title: 'Listening in space', text: 'The project uses sound and immersion to explore urban noise as something felt as well as heard. The portfolio includes concept visuals, headset studies, and a diagram of spatial sound around the listener.' },
    ],
    stack: ['Spatial audio', 'Extended reality'],
    gallery: frames([['073', 'Spatial audio diagram showing layers around a listener'], ['074', 'Radial concept artwork about sound'], ['075', 'Concept artwork of a seated figure surrounded by color'], ['077', 'Illustration of a headphone listener in an urban landscape'], ['076', 'Concept collage about sound and the brain'], ['078', 'Headset study'], ['079', 'Alternate headset study']]),
    links: [{ text: 'View project folder', url: 'https://drive.google.com/drive/folders/1f6PxUXBkzqN6OZ4llpm1cFqBCTSuFvQN?usp=drive_link' }],
  },
  {
    id: 'hassan-lagos', name: 'Hassan Ephemeral Lagos', subtitle: 'Photography, fashion and immersive environments', when: '2024', where: 'Lagos, Nigeria',
    tags: ['Art & Creative Tech', 'Immersive / XR'],
    intro: 'An exhibition and installation that combines photography, fashion, art, and sound to explore metropolitan Lagos.',
    notes: [{ title: 'Physical and virtual', text: 'The documentation places photographs of Lagos alongside digital streets, built environments, and a virtual exhibition room, looking at how people live in and shape the city.' }],
    gallery: frames([['054', 'Photograph of a Lagos building and street'], ['056', 'Digitally modeled building and surrounding street'], ['055', 'Digital street-level view'], ['057', 'Dark virtual exhibition room'], ['058', 'Digital roadway'], ['060', 'Detail of a modeled building entrance']]),
    links: [{ text: 'View project folder', url: 'https://drive.google.com/drive/folders/1W_MMi4smYoO7YMc-XZwHZjXs17JmaaJj?usp=sharing' }],
  },
  {
    id: 'roam-and-nest', name: 'Roam and Nest', subtitle: 'Transi App / Sustainable transport', when: '2023',
    tags: ['Software', 'Research'],
    intro: 'A sustainability project exploring transportation solutions in the context of COP28.',
    notes: [{ title: 'Exploring transport', text: 'The portfolio shows map-based interface studies, digital city views, and simulation imagery. These document the project’s exploration of the relationship between transport systems and the built environment.' }],
    gallery: frames([['072', 'Map interface displayed on desktop and tablet'], ['069', 'Street-level city simulation'], ['070', 'Transportation network visualized in a city model'], ['071', 'Aerial view of a digital city'], ['068', 'Workspace showing simulation software']]),
    links: [{ text: 'View project demo', url: 'https://drive.google.com/file/d/1nGbKyAleRVHJr6XpIFNQaKYSkLY3LKSp/view?usp=sharing' }],
  },
]
