import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { Variants } from 'framer-motion'

type Marker = {
  id: string
  label: string
  position: string
  title: string
  text: string
}

type Module = {
  number: string
  title: string
  text: string
  detail: string
  image: string
  icon: 'flask' | 'waves' | 'book'
  reverse?: boolean
}

const markers: Marker[] = [
  {
    id: 'gunung',
    label: 'Gunung Tumpang Pitu',
    position: 'top-[39%] left-[29%] max-lg:top-[30%] max-lg:left-[12%]',
    title: 'Aktivitas pertambangan emas',
    text: 'Aktivitas pertambangan emas yang dilakukan oleh PT BSI berpotensi menimbulkan perubahan bentang alam di kawasan Banyuwangi. Proses eksplorasi dan eksploitasi tambang dapat menyebabkan degradasi lingkungan berupa berkurangnya tutupan vegetasi, erosi tanah, serta perubahan struktur kawasan perbukitan. Selain itu, penggunaan bahan kimia dalam proses pengolahan mineral berisiko mencemari tanah dan sumber air apabila tidak dikelola secara optimal. Intensitas aktivitas alat berat juga berpotensi meningkatkan polusi udara dan kebisingan di sekitar area pertambangan. Permasalahan tersebut memunculkan urgensi akan pengelolaan tambang yang berkelanjutan dan berbasis prinsip ramah lingkungan.',
  },
  {
    id: 'warga',
    label: 'Pemukiman Warga',
    position: 'top-[51%] left-[52%] max-lg:top-[42%] max-lg:left-[43%]',
    title: 'Ruang hidup komunitas',
    text: 'Keberadaan aktivitas pertambangan memberikan pengaruh terhadap kondisi sosial, ekonomi, dan lingkungan masyarakat sekitar. Di satu sisi, sektor pertambangan mampu membuka peluang kerja dan meningkatkan aktivitas ekonomi lokal. Namun, di sisi lain masyarakat menghadapi kekhawatiran terhadap kualitas lingkungan hidup, terutama terkait kesehatan, kenyamanan, dan keberlanjutan sumber daya alam. Kurangnya literasi masyarakat mengenai sistem pengelolaan tambang juga menyebabkan munculnya berbagai persepsi dan konflik sosial antara kelompok yang mendukung maupun menolak aktivitas pertambangan. Oleh karena itu, diperlukan edukasi yang objektif dan mudah diakses agar masyarakat memperoleh pemahaman yang komprehensif mengenai dampak pertambangan.',
  },
  {
    id: 'pulau',
    label: 'Pulau Merah',
    position: 'top-[55%] right-[16%] max-lg:top-[30%] max-lg:right-[8%]',
    title: 'Ikon pesisir Banyuwangi',
    text: 'Aktivitas pertambangan di wilayah Banyuwangi berpotensi memberikan dampak terhadap ekosistem pesisir dan laut di sekitarnya. Limbah serta sedimentasi hasil pertambangan dapat memengaruhi kualitas air laut dan keberlangsungan habitat biota laut. Kondisi tersebut berpotensi menurunkan produktivitas sektor perikanan serta mengancam mata pencaharian masyarakat pesisir yang bergantung pada sumber daya kelautan. Selain itu, kerusakan ekosistem pesisir juga dapat berdampak pada sektor pariwisata bahari yang menjadi salah satu potensi daerah Banyuwangi. Oleh sebab itu, pengawasan lingkungan dan pengelolaan limbah secara berkelanjutan menjadi aspek penting dalam menjaga keseimbangan antara aktivitas industri dan kelestarian ekosistem laut.',
  },
]

const modules: Module[] = [
  {
    number: '01',
    title: 'Pertambangan Emas dan Kelestarian Lingkungan Banyuwangi',
    text: 'Memahami transformasi kimiawi jutaan tahun yang mengubah deposit mineral menjadi formasi batuan merah ikonik di Banyuwangi selatan.',
    detail:
      'Modul ini merangkum hubungan intrusi batuan, alterasi hidrotermal, dan jejak mineral yang membentuk karakter Tumpang Pitu.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDDGsOng_JB-bqxkIOpF8dw8Skc0y_ethCznlKSIs6vUoNpbrLUrFFHbYukkctFDun2OkMSegfsHZ3v9d4AO3dURA-vf6RlwB6z1n8z-Z36N2-nysFg3p6KqCMgU6Tkk4-nYi3YylA45CoFycWJBPLNTsetkcQbKFqFdMo9nmQeg7ammucloISuCxSPJtz5_UUabG79Rkr0QVU93ap_8X0a6h7LPr6goqojmS0ytUbCVyfrtQPnV_66Qcbc70UQfKBOc-h7gg-AKGQ',
    icon: 'flask',
  },
  {
    number: '02',
    title: 'Ekosistem Pesisir & Arus',
    text: 'Dinamika arus Samudra Hindia memainkan peran vital dalam menjaga sirkulasi nutrien bagi ekosistem sekitar Pulau Merah.',
    detail:
      'Pengunjung dapat membandingkan pola arus, zona pesisir, dan titik-titik yang sensitif terhadap perubahan aktivitas manusia.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCA3vzilhTR1rglvdKmtkdxoepgjth0IZI96UNy1Mo27kMEoznjG84qJif_mNuudfbcU5zEgUuT0ts0CCB0usXq-zjIlAlPEZ5zC5e_XXCn0FhSIbsyUxc21xRPnaYZj8Qp1o3E9bGBXL_ViYo_RDOK8A3EdtLxKvOBAISdio7XDFBUiIE6Tl7m2BHnqSIhmHZMFfnzN4R92lkryfjMGW9-atbdPgV-QmKm_0F7CUoFcsNIV5hkmX9islGowCyB2uIOw8jAFiKN9NQ',
    icon: 'waves',
    reverse: true,
  },
  {
    number: '03',
    title: 'Arsip Riset & Geohistoris',
    text: 'Menelusuri catatan sejarah penjelajahan dan riset geologi Pulau Merah sejak dekade awal penelitian lapangan.',
    detail:
      'Bagian arsip menempatkan foto, catatan survei, dan narasi lokal sebagai bahan belajar yang mudah dipindai.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAPKEhpnOh7O9-7dXeJQxeqXSqD1BAOswlwAGuY8GfBofc2viZYI3EsadyrZNgfDYN2uoDthPgY6a6j3w5RqRfzsV9F43eTORcV-ptC3CCbyAI8cMT6Lr_mPHZ5_bkeJUGtVmbiQYthIBg209Znp47IauASotkzpYTE-70yNCyh4osmocriOOYnTcMutEpxxEGhjOpV3GHbvCRN9fPNBSOiObi_pIYRj4bcZlj-IPhyWq9Y_0o79j1hovcdpaQn8z3kKQh2t-dIneI',
    icon: 'book',
  },
]

const navItems = [
  { id: 'hero', label: 'Ekspedisi' },
  { id: 'materi', label: 'Materi' },
  { id: 'peta', label: 'Peta Interaktif' },
  { id: 'tentang', label: 'Tentang' },
]

const navButton =
  'relative border-0 bg-transparent py-1.5 font-["Space_Grotesk"] text-[0.73rem] font-bold uppercase tracking-[0.08em] text-white/70 transition-colors hover:text-[#e8be60] after:absolute after:right-0 after:bottom-0 after:left-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-[#e8be60] after:transition-transform'
const eyebrow =
  'inline-flex items-center gap-3 font-["Space_Grotesk"] text-xs font-bold uppercase tracking-[0.1em] text-[#e8be60]'
const glassPanel =
  'border border-[#e8be60]/25 bg-[#0e315a]/70 shadow-[inset_1px_1px_0_rgba(232,190,96,0.18)] backdrop-blur-2xl'

const markerVariants = {
  hidden: { opacity: 0, y: 26, scale: 0.72 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: 0.55 + index * 0.22,
      type: 'spring' as const,
      stiffness: 520,
      damping: 16,
      mass: 0.7,
    },
  }),
}

const reveal: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: 'easeOut' },
  },
}

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

function Icon({ name }: { name: Module['icon'] }) {
  const common = 'h-6 w-6 fill-none stroke-current stroke-[1.7] [stroke-linecap:round] [stroke-linejoin:round]'

  if (name === 'waves') {
    return (
      <svg className={common} viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 16c2.8 0 2.8-2 5.6-2s2.8 2 5.6 2S17 14 21 14" />
        <path d="M3 11c2.8 0 2.8-2 5.6-2s2.8 2 5.6 2S17 9 21 9" />
      </svg>
    )
  }

  if (name === 'book') {
    return (
      <svg className={common} viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 5.5A3.5 3.5 0 0 1 8.5 2H20v17H8.5A3.5 3.5 0 0 0 5 22V5.5Z" />
        <path d="M5 5.5A3.5 3.5 0 0 0 1.5 2H1v17h.5A3.5 3.5 0 0 1 5 22" />
      </svg>
    )
  }

  return (
    <svg className={common} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M9 3h6" />
      <path d="M10 3v5.2L4.8 18.4A2 2 0 0 0 6.6 21h10.8a2 2 0 0 0 1.8-2.6L14 8.2V3" />
      <path d="M7.5 15h9" />
    </svg>
  )
}

function App() {
  const [activeMarker, setActiveMarker] = useState<Marker | null>(null)
  const [selectedModule, setSelectedModule] = useState<Module | null>(null)
  const [activeNav, setActiveNav] = useState('hero')

  function handleNavClick(id: string) {
    setActiveNav(id)
    scrollToSection(id)
  }

  return (
    <main className="min-h-svh overflow-x-hidden bg-[#0e315a] font-['Sora'] text-[#e1e3e4]">
      <motion.nav
        className="fixed inset-x-0 top-0 z-50 mx-auto flex w-full items-center justify-between gap-6 bg-linear-to-b from-[#0e315a]/90 to-[#0e315a]/0 px-5 py-1 backdrop-blur-md sm:px-[5vw] lg:px-[72px]"
        aria-label="Navigasi utama"
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
      >
        <button
          className="grid h-20 w-44 place-items-center rounded p-1 sm:h-18 sm:w-56"
          onClick={() => handleNavClick('hero')}
          type="button"
          aria-label="Taluna"
        >
          <img className="max-h-20 w-full object-contain" src="/LOGO_TALUNA-removebg-preview.png" alt="Logo Taluna" />
        </button>

        <div className="hidden items-center gap-4 md:flex lg:gap-8">
          {navItems.map((item) => (
            <button
              className={`${navButton} ${
                activeNav === item.id ? 'text-[#e8be60] after:scale-x-100' : ''
              }`}
              onClick={() => handleNavClick(item.id)}
              type="button"
              key={item.id}
            >
              {item.label}
            </button>
          ))}
        </div>

        <motion.button
          className="rounded-sm border-0 bg-[#e8be60] px-3 py-2.5 font-['Space_Grotesk'] text-[0.62rem] font-bold uppercase tracking-[0.04em] text-[#0e315a] sm:px-5 sm:text-xs"
          onClick={() => handleNavClick('materi')}
          whileHover={{ y: -2, boxShadow: '0 0 26px rgba(234,179,8,0.32)' }}
          whileTap={{ scale: 0.96 }}
          type="button"
        >
          Mulai Jelajah
        </motion.button>
      </motion.nav>

      <section
        className="relative flex h-screen min-h-[720px] items-end overflow-hidden px-5 pt-[170px] pb-20 sm:px-[5vw] lg:px-[72px] lg:pb-28"
        id="hero"
      >
        <motion.video
          className="absolute inset-0 h-full w-full scale-[1.22] object-cover object-center saturate-[1.05]"
          src="/pixelbin-video.mp4"
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_36%,rgba(232,190,96,0.08),transparent_28%),linear-gradient(180deg,rgba(14,49,90,0.05),rgba(14,49,90,0.42)_52%,rgba(14,49,90,0.9)_88%,#0e315a)]" />

        {markers.map((marker, index) => (
          <motion.button
            className={`group absolute z-10 grid size-7 animate-marker-float place-items-center rounded-full border text-left text-xs font-extrabold text-white shadow-[0_18px_40px_rgba(0,0,0,0.32)] backdrop-blur-xl after:absolute after:top-[calc(100%+4px)] after:left-1/2 after:h-8 after:w-0.5 after:bg-linear-to-b after:from-[#e8be60] after:to-[#e8be60]/0 after:content-[''] sm:size-8 ${marker.position} ${
              activeMarker?.id === marker.id
                ? 'border-[#c43b26] bg-[#c43b26] shadow-[0_0_28px_rgba(196,59,38,0.46)]'
                : 'border-[#e8be60]/70 bg-[#0e315a]/70 hover:border-[#c43b26] hover:bg-[#c43b26]'
            }`}
            custom={index}
            initial="hidden"
            animate="visible"
            variants={markerVariants}
            whileHover={{ y: -3, scale: 1.04, boxShadow: '0 0 28px rgba(196,59,38,0.36)' }}
            whileTap={{ scale: 0.94 }}
            key={marker.id}
            onClick={() => setActiveMarker(activeMarker?.id === marker.id ? null : marker)}
            type="button"
          >
            <span className="absolute size-3 rounded-full bg-[#e8be60] shadow-[0_0_18px_rgba(234,179,8,0.72)] transition group-hover:scale-75 group-hover:bg-white" />
            <span className="absolute size-7 rounded-full border border-[#e8be60]/50 opacity-70 transition group-hover:scale-150 group-hover:opacity-0 sm:size-8" />
            <span className="pointer-events-none absolute left-[calc(100%+10px)] top-1/2 origin-left -translate-y-1/2 scale-x-75 rounded-full border border-[#e8be60]/35 bg-[#0e315a]/85 px-3 py-1.5 font-['Space_Grotesk'] text-[0.68rem] font-bold uppercase tracking-[0.06em] whitespace-nowrap text-white opacity-0 shadow-[0_14px_32px_rgba(0,0,0,0.35)] backdrop-blur-xl transition duration-300 group-hover:scale-x-100 group-hover:opacity-100 max-sm:left-1/2 max-sm:top-[calc(100%+12px)] max-sm:-translate-x-1/2 max-sm:translate-y-0 max-sm:origin-top">
              {marker.label}
            </span>
            <span className="sr-only">
              Buka detail {marker.label}
            </span>
          </motion.button>
        ))}

        <AnimatePresence>
          {activeMarker && (
            <motion.div
              className="fixed inset-0 z-40 flex items-center justify-center bg-[#0e315a]/65 px-5 backdrop-blur-[2px]"
              onClick={() => setActiveMarker(null)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.aside
                className={`w-[min(460px,100%)] origin-center rounded-lg bg-[#0e315a]/85 p-6 shadow-[0_30px_90px_rgba(0,0,0,0.55),0_0_34px_rgba(232,190,96,0.18)] ${glassPanel}`}
                onClick={(event) => event.stopPropagation()}
                initial={{ opacity: 0, y: 24, scale: 0.82 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.92 }}
                transition={{ type: 'spring', stiffness: 520, damping: 18, mass: 0.75 }}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className={eyebrow}>Titik Observasi</span>
                  <button
                    className="grid size-7 shrink-0 place-items-center rounded-full border border-[#e8be60]/25 bg-white/5 text-sm leading-none text-white/70 transition hover:border-[#e8be60] hover:text-[#e8be60]"
                    onClick={() => setActiveMarker(null)}
                    type="button"
                    aria-label="Tutup popup marker"
                  >
                    x
                  </button>
                </div>
                <h2 className="mt-3 mb-2 text-2xl font-bold text-white">{activeMarker.title}</h2>
                <p className="m-0 font-['Source_Serif_4'] text-lg leading-relaxed text-[#e1e3e4]/85">
                  {activeMarker.text}
                </p>
              </motion.aside>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          className="relative z-10 w-full max-w-[760px]"
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className=" max-w-[840px] text-xl leading-[1.2] font-extrabold tracking-wide text-[#e8be60] drop-shadow-2xl md:text-5xl">
            TALUNA: <span className="text-white">MENELUSURI JEJAK TAMBANG</span>{' '}
            <span className="text-white">DI PESISIR BANYUWANGI</span>
          </h1>
        </motion.div>
      </section>

      <section
        className="bg-[radial-gradient(circle_at_84%_18%,rgba(232,190,96,0.18),transparent_28%),linear-gradient(180deg,#0e315a,#123d6f)] px-5 pt-20 sm:px-[5vw] lg:px-[72px] lg:pt-28"
        id="materi"
      >
        <motion.div
          className="mx-auto mb-16 text-center lg:mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={reveal}
        >
          <span className={eyebrow}>Modul Pembelajaran</span>
          <h2 className="mt-3 text-[clamp(2rem,4vw,3.2rem)] leading-none font-bold text-white">
            Eksplorasi Mendalam
          </h2>
        </motion.div>

        <div className="mx-auto grid w-full max-w-[1280px] gap-20 lg:gap-32">
          {modules.map((item) => (
              <motion.article
                className={`grid items-center gap-10 lg:grid-cols-[minmax(0,1.02fr)_minmax(320px,0.98fr)] lg:gap-16 ${
                  item.reverse ? 'lg:grid-cols-[minmax(320px,0.98fr)_minmax(0,1.02fr)]' : ''
                }`}
                key={item.number}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                variants={reveal}
              >
                <motion.div
                  className={`overflow-hidden rounded-lg border border-[#e8be60]/15 bg-[#123d6f] shadow-[0_28px_70px_rgba(0,0,0,0.28)] ${
                    item.reverse ? 'lg:order-2' : ''
                  }`}
                  whileHover={{ scale: 1.015 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                >
                  <img
                    className="block aspect-4/3 w-full object-cover transition duration-700 hover:scale-105"
                    src={item.image}
                    alt={item.title}
                  />
                </motion.div>
                <div className={item.reverse ? 'lg:order-1' : ''}>
                  <div className="mb-4 flex items-center gap-4">
                    <strong className="text-[clamp(3.6rem,7vw,5.2rem)] leading-none text-[#e1e3e4]/10">
                      {item.number}
                    </strong>
                    <span className="grid size-[38px] place-items-center rounded bg-[#e8be60]/10 text-[#e8be60]">
                      <Icon name={item.icon} />
                    </span>
                  </div>
                  <h3 className="mb-3.5 text-[clamp(1.55rem,3vw,2.35rem)] leading-tight font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mb-5 max-w-[620px] font-['Source_Serif_4'] text-[1.04rem] leading-relaxed text-[#c3c6d0]">
                    {item.text}
                  </p>
                  <motion.button
                    className="rounded-sm border border-[#e8be60] bg-transparent px-5 py-3 font-['Space_Grotesk'] text-xs font-bold uppercase tracking-[0.04em] text-[#e8be60]"
                    onClick={() => setSelectedModule(item)}
                    whileHover={{ backgroundColor: '#e8be60', color: '#0e315a' }}
                    whileTap={{ scale: 0.96 }}
                    type="button"
                  >
                    Lihat Detail
                  </motion.button>
                </div>
              </motion.article>
            ))}
        </div>
      </section>

      <AnimatePresence>
        {selectedModule && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0e315a]/85 px-5 backdrop-blur-[3px]"
            onClick={() => setSelectedModule(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.aside
              className={`grid w-[min(760px,100%)] max-h-[86svh] overflow-hidden rounded-lg bg-[#0e315a]/90 shadow-[0_34px_100px_rgba(0,0,0,0.62),0_0_38px_rgba(232,190,96,0.16)] md:grid-cols-[0.9fr_1.1fr] ${glassPanel}`}
              onClick={(event) => event.stopPropagation()}
              initial={{ opacity: 0, y: 26, scale: 0.86 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 500, damping: 20, mass: 0.8 }}
            >
              <img
                className="h-56 w-full object-cover md:h-full"
                src={selectedModule.image}
                alt={selectedModule.title}
              />
              <div className="overflow-y-auto p-6 sm:p-8">
                <div className="mb-4 flex items-start justify-between gap-4">
                  <div>
                    <span className={eyebrow}>Materi {selectedModule.number}</span>
                    <h2 className="mt-3 text-2xl font-bold leading-tight text-white sm:text-3xl">
                      {selectedModule.title}
                    </h2>
                  </div>
                  <button
                    className="grid size-8 shrink-0 place-items-center rounded-full border border-[#e8be60]/25 bg-white/5 text-sm leading-none text-white/70 transition hover:border-[#e8be60] hover:text-[#e8be60]"
                    onClick={() => setSelectedModule(null)}
                    type="button"
                    aria-label="Tutup popup materi"
                  >
                    x
                  </button>
                </div>
                <p className="mb-4 font-['Source_Serif_4'] text-lg leading-relaxed text-[#e1e3e4]/85">
                  {selectedModule.text}
                </p>
                <p className="border-l-2 border-[#e48a46] pl-4 font-['Source_Serif_4'] text-lg leading-relaxed text-[#f2d7bd]">
                  {selectedModule.detail}
                </p>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      <section
        className="relative grid min-h-[560px] place-items-center overflow-hidden bg-[#123d6f] px-5 py-24"
        id="peta"
      >
        <div className="absolute inset-0 opacity-25" aria-hidden="true">
          {[17, 34, 52, 70].map((top) => (
            <span
              className="absolute -right-[8%] -left-[8%] h-[120px] rounded-[50%] border-t-2 border-[#e8be60]/20"
              style={{ top: `${top}%` }}
              key={top}
            />
          ))}
        </div>

        <motion.div
          className="relative z-10 max-w-[760px] text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.45 }}
          variants={reveal}
        >
          <span className={eyebrow}>Peta Interaktif</span>
          <h2 className="mt-3 text-[clamp(2rem,4vw,3.2rem)] leading-none font-bold text-white">
            Lanjutkan Eksplorasi
          </h2>
          <p className="mx-auto mt-5 mb-11 font-['Source_Serif_4'] text-lg leading-relaxed text-[#c3c6d0]">
            Gunakan titik observasi, modul lapangan, dan materi lanjutan untuk membaca hubungan
            antara tambang, pesisir, dan komunitas lokal.
          </p>
        </motion.div>

        <motion.div
          className="relative z-10 grid justify-items-center gap-4 rounded border border-[#e8be60]/25 bg-[#123d6f]/85 p-6 shadow-[0_30px_90px_rgba(0,0,0,0.3),0_0_34px_rgba(228,138,70,0.18)] backdrop-blur-xl sm:p-8"
          aria-label="QR materi lanjutan"
          initial={{ opacity: 0, scale: 0.86 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ type: 'spring', stiffness: 360, damping: 18 }}
        >
          <div className="grid size-40 grid-cols-7 gap-1.5 border-[12px] border-white bg-white p-4 outline-2 outline-[#e48a46] sm:size-48">
            {Array.from({ length: 49 }, (_, index) => (
              <i
                key={index}
                className={
                  index % 2 === 0 || [8, 16, 32, 40].includes(index)
                    ? 'bg-[#0e315a]'
                    : 'bg-white'
                }
              />
            ))}
          </div>
          <span className="font-['Space_Grotesk'] text-xs font-bold uppercase tracking-[0.08em] text-[#e1e3e4]/70">
            Scan untuk Materi Lanjutan
          </span>
        </motion.div>
      </section>

      <footer
        className="grid justify-items-center gap-7 border-t border-[#e8be60]/10 bg-[#0e315a] px-5 py-16 text-center"
        id="tentang"
      >
        <strong className="text-2xl text-[#e8be60]">Tambang & Lautan</strong>
        <div className="flex flex-wrap justify-center gap-x-11 gap-y-4">
          <a className="text-sm text-[#c3c6d0] no-underline hover:text-[#e8be60]" href="#hero">
            Kebijakan Privasi
          </a>
          <a className="text-sm text-[#c3c6d0] no-underline hover:text-[#e8be60]" href="#materi">
            Syarat & Ketentuan
          </a>
          <a className="text-sm text-[#c3c6d0] no-underline hover:text-[#e8be60]" href="#peta">
            Kontak Kami
          </a>
          <a className="text-sm text-[#c3c6d0] no-underline hover:text-[#e8be60]" href="#materi">
            Arsip Riset
          </a>
        </div>
        <p className="m-0 max-w-[520px] text-sm leading-relaxed text-[#c3c6d0]/55">
          &copy; 2024 Tambang dan Lautan. Menjelajahi kedalaman tanah dan samudera untuk edukasi
          berkelanjutan.
        </p>
      </footer>
    </main>
  )
}

export default App








