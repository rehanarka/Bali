import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { Variants } from 'framer-motion'

type Marker = {
  id: string
  label: string
  position: string
  title: string
  text: string
  image?: string
}

type Module = {
  title: string
  text: string
  detail: string
  image: string
  scienceFacts?: {
    symbol: string
    title: string
    category: string
    text: string
  }[]
  detailCards?: {
    title: string
    text: string
    image: string
  }[]
  reverse?: boolean
}

const markers: Marker[] = [
  {
    id: 'gunung',
    label: 'Gunung Tumpang Pitu',
    position: 'top-[23%] left-[29%] max-lg:top-[30%] max-lg:left-[12%]',
    title: 'Aktivitas pertambangan emas',
    text: 'PT BSI merupakan perusahaan pertambangan emas yang berlokasi di Dusun Pancer, Sumberagung, Kec. Pesanggaran, Kabupaten Banyuwangi, Jawa Timur 68488.\n\nAktivitas pertambangan emas di wilayah tersebut berpotensi menimbulkan perubahan bentang alam di kawasan Banyuwangi. Proses eksplorasi dan eksploitasi tambang dapat menyebabkan degradasi lingkungan berupa berkurangnya tutupan vegetasi, erosi tanah, serta perubahan struktur kawasan perbukitan. Selain itu, penggunaan bahan kimia dalam proses pengolahan mineral berisiko mencemari tanah dan sumber air apabila tidak dikelola secara optimal. Intensitas aktivitas alat berat juga berpotensi meningkatkan polusi udara dan kebisingan di sekitar area pertambangan. Permasalahan tersebut memunculkan urgensi akan pengelolaan tambang yang berkelanjutan dan berbasis prinsip ramah lingkungan.',
    image: '/lokasi-bsi-map.png',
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
    position: 'top-[40%] right-[16%] max-lg:top-[30%] max-lg:right-[8%]',
    title: 'Ikon pesisir Banyuwangi',
    text: 'Aktivitas pertambangan di wilayah Banyuwangi berpotensi memberikan dampak terhadap ekosistem pesisir dan laut di sekitarnya. Limbah serta sedimentasi hasil pertambangan dapat memengaruhi kualitas air laut dan keberlangsungan habitat biota laut. Kondisi tersebut berpotensi menurunkan produktivitas sektor perikanan serta mengancam mata pencaharian masyarakat pesisir yang bergantung pada sumber daya kelautan. Selain itu, kerusakan ekosistem pesisir juga dapat berdampak pada sektor pariwisata bahari yang menjadi salah satu potensi daerah Banyuwangi. Oleh sebab itu, pengawasan lingkungan dan pengelolaan limbah secara berkelanjutan menjadi aspek penting dalam menjaga keseimbangan antara aktivitas industri dan kelestarian ekosistem laut.',
  },
]

const modules: Module[] = [
  {
    title: 'Kawasan Penting yang Perlu Dijaga',
    text: 'Aktivitas pertambangan emas di PT BSI membuat beberapa wilayah seperti Pulau Merah, Pantai Pancer, dan Gunung Tumpang Pitu perlu dilindungi dan diperhatikan. Kawasan tersebut memiliki peran penting bagi ekosistem, pariwisata, serta kehidupan masyarakat pesisir sehingga kelestariannya harus tetap dijaga dari dampak aktivitas pertambangan.',
    detail:
      `Pulau Merah merupakan pantai yang berdekatan langsung dengan lokasi pertambangan. Kawasan ini perlu dilindungi karena menjadi ikon wisata Banyuwangi sekaligus wilayah pesisir yang rentan terhadap pencemaran laut akibat aktivitas pertambangan.

Pantai Pancer menjadi tempat mata pencaharian masyarakat Pesanggaran untuk berlaut. Jika kualitas air laut menurun akibat limbah tambang, maka hasil laut dan kehidupan warga sekitar juga akan terdampak.

Gunung Tumpang Pitu perlu dijaga karena berfungsi sebagai kawasan hijau dan daerah resapan air. Kerusakan gunung akibat aktivitas tambang dapat memicu longsor, berkurangnya sumber air, dan hilangnya habitat alami di sekitarnya.`,
    image: 'https://thfvnext.bing.com/th/id/OIP.fpS2DUJv2kFnHPnREVCA6wHaEK?w=329&h=184&c=7&r=0&o=7&cb=thfvnextfalcon&dpr=1.3&pid=1.7&rm=3',
    detailCards: [
      {
        title: 'Pulau Merah',
        text: 'Sebuah pantai yang berdekatan langsung dengan lokasi pertambangan, menjadi tempat yang perlu dilindungi karena menjadi ikon wisata Banyuwangi sekaligus kawasan pesisir yang rentan terhadap pencemaran laut akibat aktivitas pertambangan. Kerusakan lingkungan di sekitar wilayah ini dapat mengurangi keindahan alam dan mengancam ekosistem pantai.',
        image: 'https://thfvnext.bing.com/th/id/OIP.fpS2DUJv2kFnHPnREVCA6wHaEK?w=329&h=184&c=7&r=0&o=7&cb=thfvnextfalcon&dpr=1.3&pid=1.7&rm=3',
      },
      {
        title: 'Pantai Pancer',
        text: 'Menjadi tempat mata pencaharian masyarakat Pesanggaran untuk berlaut juga perlu diperhatikan. Jika kualitas air laut menurun akibat limbah tambang, maka hasil laut dan kehidupan warga sekitar juga akan terdampak.',
        image: 'https://jadwaltravel.com/wp-content/uploads/2019/12/Tiket-Masuk-Pantai-Pancer-door.jpg',
      },
      {
        title: 'Gunung Tumpang Pitu',
        text: 'Tempat yang perlu dijaga karena berfungsi sebagai kawasan hijau dan daerah resapan air. Kerusakan gunung akibat aktivitas tambang dapat memicu longsor, berkurangnya sumber air, dan hilangnya habitat alami di sekitarnya.',
        image: 'https://www.javanesiatours.com/wp-content/uploads/2025/12/4-4-1024x576.jpg',
      },
    ],
  },
  {
    title: 'Belajar Fakta Ilmiah tentang Pertambangan dan Lingkungan',
    text: 'Aktivitas pertambangan emas di kawasan Gunung Tumpang Pitu menghasilkan material sisa tambang yang mengandung berbagai logam berat, seperti:',
    detail:
      `Merkuri (Hg)→ digunakan atau muncul dalam proses pemisahan emas. Merkuri bersifat toksik dan dapat mencemari air laut serta rantai makanan.
* Arsen (As)→ terkandung alami pada batuan tambang emas. Jika terpapar dalam jumlah tinggi dapat menurunkan kualitas air dan berbahaya bagi kesehatan.
* Kadmium (Cd)→ dapat berasal dari limbah batuan tambang dan berpotensi merusak kesuburan tanah.
* Timbal (Pb)→ logam berat yang dapat mencemari sedimen dan mengganggu ekosistem perairan.
* *Sianida (CN)* → bahan kimia yang umum digunakan dalam proses ekstraksi emas untuk memisahkan emas dari batuan mineral.`,
    scienceFacts: [
      {
        symbol: 'Hg',
        title: 'Merkuri',
        category: 'Logam berat toksik',
        text: 'Digunakan atau muncul dalam proses pemisahan emas. Merkuri bersifat toksik dan dapat mencemari air laut serta masuk ke rantai makanan.',
      },
      {
        symbol: 'As',
        title: 'Arsen',
        category: 'Unsur alami batuan',
        text: 'Terkandung alami pada batuan tambang emas. Jika terpapar dalam jumlah tinggi, arsen dapat menurunkan kualitas air dan berbahaya bagi kesehatan.',
      },
      {
        symbol: 'Cd',
        title: 'Kadmium',
        category: 'Kontaminan limbah batuan',
        text: 'Dapat berasal dari limbah batuan tambang dan berpotensi merusak kesuburan tanah jika tidak dikelola dengan baik.',
      },
      {
        symbol: 'Pb',
        title: 'Timbal',
        category: 'Pencemar sedimen',
        text: 'Logam berat yang dapat mencemari sedimen dan mengganggu ekosistem perairan, terutama organisme yang hidup di dasar perairan.',
      },
      {
        symbol: 'CN',
        title: 'Sianida',
        category: 'Bahan kimia ekstraksi',
        text: 'Bahan kimia yang umum digunakan dalam proses ekstraksi emas untuk memisahkan emas dari batuan mineral.',
      },
    ],
    image: 'https://mmc.tirto.id/image/2024/10/26/proyek-tambang-emas-tujuh-bukit--2_ratio-16x9.jpg',
    reverse: true,
  },
  {
    title: 'Ayo Uji Pemahamanmu!',
    text: 'Setelah mempelajari materi, peserta didik dapat mencoba game dan kuis interaktif untuk menguji pemahaman secara menyenangkan.',
    detail:
      `Setelah mempelajari materi tentang pertambangan dan lingkungan, peserta didik dapat mencoba berbagai game dan kuis interaktif untuk menguji pemahaman.

Fitur ini dapat diakses melalui QR Code yang terhubung ke kuis pilihan ganda, tebak fakta atau mitos, puzzle lingkungan, serta tantangan menjaga ekosistem laut.

Belajar akan lebih menyenangkan jika dilakukan secara interaktif dan kreatif.`,
    image: '/TalunaGame.png',
  },
  {
    title: 'Mari Menjadi Generasi Peduli Lingkungan',
    text: 'Alam Banyuwangi adalah warisan berharga yang harus dijaga bersama. Melalui kepedulian terhadap lingkungan, kita dapat membantu melindungi pantai, laut, dan kawasan hijau agar tetap lestari bagi generasi sekarang dan masa depan.',
    detail:
      `Lingkungan yang bersih dan sehat adalah tanggung jawab bersama. Aktivitas pertambangan dapat berjalan berdampingan dengan kelestarian lingkungan apabila disertai kepedulian, pengawasan, dan pengelolaan yang baik.

Sebagai generasi muda, kita dapat ikut menjaga lingkungan dengan tidak membuang sampah sembarangan, menghemat penggunaan air, menjaga kebersihan pantai dan sungai, mengikuti kegiatan penghijauan, serta mengedukasi masyarakat tentang pentingnya menjaga lingkungan.

Alam memberikan kehidupan bagi manusia. Oleh karena itu, manusia juga memiliki tanggung jawab untuk menjaga dan melestarikannya demi masa depan yang lebih baik.
`,
    image: '/GambarLast.png',
    reverse: true,
  },
]

const navItems = [
  { id: 'hero', label: 'Ekspedisi' },
  { id: 'materi', label: 'Materi' },
  { id: 'peta', label: 'Game Quiz' },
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
  hidden: { opacity: 0, y: 90, scale: 0.94 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.75, ease: 'easeOut' },
  },
}

const moduleCard: Variants = {
  hidden: { opacity: 0, y: 92, rotateX: 7, scale: 0.94 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    scale: 1,
    transition: { duration: 0.82, ease: [0.22, 1, 0.36, 1] },
  },
}

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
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
              className="fixed inset-0 z-40 flex items-center justify-center bg-[#0e315a]/70 px-5 backdrop-blur-[2px]"
              onClick={() => setActiveMarker(null)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.aside
                className={`w-[min(620px,100%)] origin-center overflow-hidden rounded-lg bg-[#0e315a]/90 shadow-[0_30px_90px_rgba(0,0,0,0.55),0_0_34px_rgba(232,190,96,0.18)] ${glassPanel}`}
                onClick={(event) => event.stopPropagation()}
                initial={{ opacity: 0, y: 24, scale: 0.82 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.92 }}
                transition={{ type: 'spring', stiffness: 520, damping: 18, mass: 0.75 }}
              >
                <div className="flex items-start justify-between gap-4 border-b border-[#e8be60]/20 p-6 pb-4">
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
                <div className="max-h-[58svh] overflow-y-auto p-6 pt-5 [scrollbar-color:#e8be60_rgba(14,49,90,0.85)] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-[#0e315a]/80 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#e8be60]">
                  <h2 className="mb-3 text-2xl font-bold text-white">{activeMarker.title}</h2>
                  {activeMarker.image && (
                    <img
                      className="mb-4 aspect-[713/266] w-full rounded-lg border border-[#e8be60]/20 object-cover shadow-[0_18px_46px_rgba(0,0,0,0.24)]"
                      src={activeMarker.image}
                      alt={`Lokasi ${activeMarker.title}`}
                    />
                  )}
                  <div className="grid gap-3 font-['Source_Serif_4'] text-lg leading-relaxed text-[#e1e3e4]/85">
                    {activeMarker.text.split('\n\n').map((paragraph) => (
                      <p className="m-0" key={paragraph}>
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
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
        className="relative overflow-hidden bg-[radial-gradient(circle_at_76%_10%,rgba(57,198,168,0.16),transparent_24%),radial-gradient(circle_at_13%_34%,rgba(232,190,96,0.2),transparent_25%),radial-gradient(circle_at_86%_78%,rgba(196,59,38,0.15),transparent_24%),linear-gradient(180deg,#0e315a_0%,#123d6f_48%,#082b4d_100%)] px-5 pt-20 pb-24 sm:px-[5vw] lg:px-[72px] lg:pt-28"
        id="materi"
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-80" aria-hidden="true">
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(232,190,96,0.07)_1px,transparent_1px),linear-gradient(180deg,rgba(232,190,96,0.05)_1px,transparent_1px)] [background-size:88px_88px] [mask-image:linear-gradient(180deg,transparent,black_12%,black_82%,transparent)]" />
          <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-linear-to-b from-transparent via-[#e8be60]/30 to-transparent max-lg:hidden" />
          <span className="absolute left-1/2 top-[8%] size-3 -translate-x-1/2 rounded-full bg-[#e8be60] shadow-[0_0_30px_rgba(232,190,96,0.85)] max-lg:hidden" />
          <span className="absolute left-1/2 top-[8%] h-28 w-px -translate-x-1/2 animate-depth-scan bg-linear-to-b from-transparent via-white to-transparent max-lg:hidden" />
          <div className="absolute left-0 top-[14%] flex animate-fish-swim items-center gap-1 text-[#e8be60]/65">
            <span className="h-0 w-0 border-y-[7px] border-r-[13px] border-y-transparent border-r-current" />
            <span className="h-2.5 w-5 rounded-full bg-current" />
          </div>
          <div className="absolute left-0 top-[42%] flex animate-fish-swim-slow items-center gap-1 text-[#e48a46]/55 [animation-delay:-8s]">
            <span className="h-0 w-0 border-y-[5px] border-r-[10px] border-y-transparent border-r-current" />
            <span className="h-2 w-4 rounded-full bg-current" />
          </div>
          <div className="absolute left-0 top-[72%] flex animate-fish-swim items-center gap-1 text-white/35 [animation-delay:-4s]">
            <span className="h-0 w-0 border-y-[6px] border-r-[11px] border-y-transparent border-r-current" />
            <span className="h-2 w-4 rounded-full bg-current" />
          </div>
          <div className="absolute inset-x-[-10%] top-24 h-40 rounded-[50%] border-t border-[#e8be60]/10" />
          <div className="absolute inset-x-[-15%] bottom-28 h-52 rounded-[50%] border-t border-[#e8be60]/10" />
          <div className="absolute left-[8%] top-[24%] size-40 animate-current-drift rounded-full border border-[#39c6a8]/18" />
          <div className="absolute right-[7%] top-[52%] size-52 animate-current-drift rounded-full border border-[#e48a46]/16 [animation-delay:-5s]" />
        </div>
        <motion.div
          className="relative z-10 mx-auto mb-14 max-w-[980px] text-center lg:mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={reveal}
        >
          <span className={eyebrow}>Modul Pembelajaran</span>
          <h2 className="mt-3 text-[clamp(2.2rem,5vw,4.6rem)] leading-[0.95] font-black text-white">
            Eksplorasi Mendalam
          </h2>
          <p className="mx-auto mt-5 max-w-2xl font-['Source_Serif_4'] text-lg leading-relaxed text-[#e1e3e4]/72">
            Pertambahan emas dan kelestarian lingkungan Banyuwangi.
          </p>
        </motion.div>

        <div className="relative z-10 mx-auto grid w-full max-w-[1240px] gap-10 lg:gap-20">
          {modules.map((item) => (
              <motion.article
                className={`group relative grid items-center gap-0 overflow-hidden rounded-lg border border-white/10 bg-[#0b3159]/70 shadow-[0_36px_120px_rgba(0,0,0,0.32),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-2xl lg:grid-cols-[minmax(0,0.96fr)_minmax(360px,1.04fr)] ${
                  item.reverse ? 'lg:grid-cols-[minmax(320px,0.98fr)_minmax(0,1.02fr)]' : ''
                }`}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.35 }}
                variants={moduleCard}
                whileHover={{ y: -8 }}
                style={{ perspective: 1200 }}
              >
                <motion.div
                  className={`relative min-h-[330px] overflow-hidden bg-[#123d6f] shadow-[0_28px_70px_rgba(0,0,0,0.28)] after:absolute after:inset-0 after:bg-[linear-gradient(180deg,transparent_35%,rgba(8,43,77,0.82))] lg:min-h-[470px] ${
                    item.reverse ? 'lg:order-2' : ''
                  }`}
                  whileHover={{ scale: 1.01 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                >
                  <img
                    className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.035]"
                    src={item.image}
                    alt={item.title}
                  />
                </motion.div>
                <div
                  className={`relative z-10 p-6 sm:p-8 lg:p-12 ${
                    item.reverse ? 'lg:order-1' : ''
                  }`}
                >
                  <h3 className="mb-4 text-[clamp(1.65rem,3.1vw,2.75rem)] leading-[1.02] font-black text-white">
                    {item.title}
                  </h3>
                  <p className="mb-6 max-w-[620px] font-['Source_Serif_4'] text-[1.06rem] leading-relaxed text-[#d8dbe2]/78">
                    {item.text}
                  </p>
                  <div className="mb-7 grid gap-2 sm:grid-cols-3">
                    {['Kenali', 'Pahami', 'Terapkan'].map((step) => (
                      <span
                        className="rounded border border-white/10 bg-white/[0.06] px-3 py-2 font-['Space_Grotesk'] text-[0.68rem] font-bold uppercase tracking-[0.08em] text-white/60"
                        key={`${item.title}-${step}`}
                      >
                        {step}
                      </span>
                    ))}
                  </div>
                  <motion.button
                    className="rounded-sm border border-[#e8be60] bg-[#e8be60] px-5 py-3 font-['Space_Grotesk'] text-xs font-black uppercase tracking-[0.06em] text-[#082b4d] shadow-[0_18px_44px_rgba(232,190,96,0.24)]"
                    onClick={() => setSelectedModule(item)}
                    whileHover={{ y: -3 }}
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
              className={`relative w-[min(980px,100%)] max-h-[88svh] overflow-y-auto overflow-x-hidden rounded-xl bg-[#082b4d]/96 shadow-[0_34px_100px_rgba(0,0,0,0.62),0_0_44px_rgba(57,198,168,0.14)] [scrollbar-color:#e8be60_rgba(8,43,77,0.85)] [scrollbar-width:thin] lg:overflow-hidden [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-[#082b4d]/80 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#e8be60] ${glassPanel}`}
              onClick={(event) => event.stopPropagation()}
              initial={{ opacity: 0, y: 34, scale: 0.86 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 500, damping: 20, mass: 0.8 }}
            >
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(232,190,96,0.05)_1px,transparent_1px),linear-gradient(180deg,rgba(232,190,96,0.04)_1px,transparent_1px)] [background-size:54px_54px] [mask-image:linear-gradient(180deg,black,transparent_72%)]" />
              <div className="relative grid lg:grid-cols-[0.9fr_1.1fr]">
                <div className="relative min-h-[260px] overflow-hidden lg:min-h-[88svh]">
                  <img
                    className="absolute inset-0 h-full w-full object-cover"
                    src={selectedModule.image}
                    alt={selectedModule.title}
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,43,77,0.05),rgba(8,43,77,0.92)),radial-gradient(circle_at_18%_16%,rgba(232,190,96,0.22),transparent_26%)]" />
                  <div className="absolute inset-x-6 bottom-6">
                    <span className={eyebrow}>Materi Pembelajaran</span>
                    <h2 className="mt-3 text-2xl font-black leading-tight text-white sm:text-3xl">
                      {selectedModule.title}
                    </h2>
                  </div>
                </div>
                <div className="relative p-6 sm:p-8 lg:max-h-[88svh] lg:overflow-y-auto lg:[scrollbar-color:#e8be60_rgba(8,43,77,0.85)] lg:[scrollbar-width:thin] lg:[&::-webkit-scrollbar]:w-2 lg:[&::-webkit-scrollbar-track]:bg-[#082b4d]/80 lg:[&::-webkit-scrollbar-thumb]:rounded-full lg:[&::-webkit-scrollbar-thumb]:bg-[#e8be60]">
                  <div className="mb-5 flex justify-end">
                    <button
                      className="grid size-8 shrink-0 place-items-center rounded-full border border-[#e8be60]/25 bg-white/5 text-sm leading-none text-white/70 transition hover:border-[#e8be60] hover:text-[#e8be60]"
                      onClick={() => setSelectedModule(null)}
                      type="button"
                      aria-label="Tutup popup materi"
                    >
                      x
                    </button>
                  </div>
                  <p className="mb-5 rounded-lg border border-[#39c6a8]/20 bg-[#123d6f]/70 p-4 font-['Source_Serif_4'] text-lg leading-relaxed text-[#e1e3e4]/88 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                    {selectedModule.text}
                  </p>
                  <div className="grid gap-3">
                    {selectedModule.scienceFacts
                      ? (
                          <div className="grid gap-3 sm:grid-cols-2">
                            {selectedModule.scienceFacts.map((fact, index) => (
                              <motion.article
                                className={`relative overflow-hidden rounded-lg border border-white/10 bg-white/[0.055] p-4 shadow-[0_18px_48px_rgba(0,0,0,0.16)] ${
                                  fact.symbol === 'CN' ? 'sm:col-span-2' : ''
                                }`}
                                initial={{ opacity: 0, y: 18 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.08 + index * 0.045, duration: 0.38, ease: 'easeOut' }}
                                key={fact.symbol}
                              >
                                <div className="mb-4 flex items-center gap-3">
                                  <span className="grid size-12 shrink-0 place-items-center rounded-lg border border-[#e8be60]/30 bg-[#e8be60] font-['Space_Grotesk'] text-base font-black text-[#082b4d] shadow-[0_0_26px_rgba(232,190,96,0.22)]">
                                    {fact.symbol}
                                  </span>
                                  <div>
                                    <h3 className="font-['Space_Grotesk'] text-base font-bold text-white">
                                      {fact.title}
                                    </h3>
                                    <p className="m-0 font-['Space_Grotesk'] text-[0.65rem] font-bold uppercase tracking-[0.08em] text-[#39c6a8]">
                                      {fact.category}
                                    </p>
                                  </div>
                                </div>
                                <p className="m-0 font-['Source_Serif_4'] text-[1.01rem] leading-relaxed text-[#f2d7bd]">
                                  {fact.text}
                                </p>
                              </motion.article>
                            ))}
                          </div>
                        )
                      : selectedModule.detailCards
                      ? selectedModule.detailCards.map((card, index) => (
                          <motion.article
                            className="overflow-hidden rounded-lg border border-white/10 bg-white/[0.055] shadow-[0_18px_48px_rgba(0,0,0,0.16)]"
                            initial={{ opacity: 0, x: 24 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.08 + index * 0.045, duration: 0.38, ease: 'easeOut' }}
                            key={card.title}
                          >
                            <img className="h-40 w-full object-cover" src={card.image} alt={card.title} />
                            <div className="relative p-4 pl-12">
                              <span className="absolute left-4 top-4 grid size-6 place-items-center rounded-full bg-[#e8be60] font-['Space_Grotesk'] text-[0.65rem] font-black text-[#082b4d]">
                                {index + 1}
                              </span>
                              <h3 className="mb-2 font-['Space_Grotesk'] text-base font-bold text-white">
                                {card.title}
                              </h3>
                              <p className="m-0 font-['Source_Serif_4'] text-[1.03rem] leading-relaxed text-[#f2d7bd]">
                                {card.text}
                              </p>
                            </div>
                          </motion.article>
                        ))
                      : selectedModule.detail.split('\n\n').map((paragraph, index) => (
                          <motion.p
                            className="relative m-0 rounded-lg border border-white/10 bg-white/[0.055] p-4 pl-12 font-['Source_Serif_4'] text-[1.03rem] leading-relaxed text-[#f2d7bd] shadow-[0_18px_48px_rgba(0,0,0,0.16)]"
                            initial={{ opacity: 0, x: 24 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.08 + index * 0.045, duration: 0.38, ease: 'easeOut' }}
                            key={paragraph}
                          >
                            <span className="absolute left-4 top-4 grid size-6 place-items-center rounded-full bg-[#e8be60] font-['Space_Grotesk'] text-[0.65rem] font-black text-[#082b4d]">
                              {index + 1}
                            </span>
                            {paragraph}
                          </motion.p>
                        ))}
                  </div>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
      <section
        className="relative grid min-h-[620px] place-items-center overflow-hidden bg-[radial-gradient(circle_at_18%_18%,rgba(232,190,96,0.16),transparent_26%),linear-gradient(180deg,#123d6f,#0e315a)] px-5 py-24"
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

        <div className="relative z-10 grid w-full max-w-[1120px] items-center gap-10 lg:grid-cols-[1fr_420px] lg:gap-16">
          <motion.div
            className="text-center lg:text-left"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.45 }}
            variants={reveal}
          >
            <span className={eyebrow}>Game Edukasi</span>
            <h2 className="mt-3 text-[clamp(2rem,4vw,3.6rem)] leading-none font-bold text-white">
              Quiz TALUNA: Jaga Laut
            </h2>
            <p className="mt-5 max-w-2xl font-['Source_Serif_4'] text-lg leading-relaxed text-[#c3c6d0] lg:text-xl">
              Uji pemahamanmu tentang hubungan pertambangan, pencemaran air laut, dan upaya menjaga
              ekosistem pesisir Banyuwangi melalui game quiz interaktif.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:items-center">
              <motion.a
                className="inline-flex rounded bg-[#e8be60] px-6 py-3 font-['Space_Grotesk'] text-sm font-bold uppercase tracking-[0.06em] text-[#0e315a] shadow-[0_16px_42px_rgba(232,190,96,0.22)]"
                href="https://gabriellarg.my.canva.site/game-quiz-edukasi-taluna-jaga-laut"
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -3, boxShadow: '0 0 30px rgba(232,190,96,0.35)' }}
                whileTap={{ scale: 0.96 }}
              >
                Klik di sini
              </motion.a>
              <span className="font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-[0.1em] text-white/55">
                atau scan QR
              </span>
            </div>
          </motion.div>

          <motion.a
            className="relative z-10 grid justify-items-center gap-4 rounded-xl border border-[#e8be60]/25 bg-[#123d6f]/85 p-5 shadow-[0_30px_90px_rgba(0,0,0,0.3),0_0_34px_rgba(228,138,70,0.18)] backdrop-blur-xl sm:p-7"
            target="_blank"
            rel="noreferrer"
            aria-label="Buka game quiz edukasi TALUNA"
            initial={{ opacity: 0, scale: 0.86, y: 26 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ type: 'spring', stiffness: 360, damping: 18 }}
            whileHover={{ y: -6 }}
          >
            <img
              className="aspect-square w-full max-w-[330px] rounded-lg bg-white object-contain p-3"
              src="/taluna-game-qr.png"
              alt="QR code game quiz edukasi TALUNA"
            />
            <span className="font-['Space_Grotesk'] text-xs font-bold uppercase tracking-[0.08em] text-[#e1e3e4]/75">
              Scan disini 
            </span>
          </motion.a>
        </div>
      </section>
      <footer
        className="grid justify-items-center gap-7 border-t border-[#e8be60]/10 bg-[#0e315a] px-5 py-16 text-center"
        id="tentang"
      >
        <strong className="text-3xl text-[#e8be60]">TALUNA</strong>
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



