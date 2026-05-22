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
  title: string
  text: string
  detail: string
  image: string
  reverse?: boolean
}

const markers: Marker[] = [
  {
    id: 'gunung',
    label: 'Gunung Tumpang Pitu',
    position: 'top-[23%] left-[29%] max-lg:top-[30%] max-lg:left-[12%]',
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
    position: 'top-[40%] right-[16%] max-lg:top-[30%] max-lg:right-[8%]',
    title: 'Ikon pesisir Banyuwangi',
    text: 'Aktivitas pertambangan di wilayah Banyuwangi berpotensi memberikan dampak terhadap ekosistem pesisir dan laut di sekitarnya. Limbah serta sedimentasi hasil pertambangan dapat memengaruhi kualitas air laut dan keberlangsungan habitat biota laut. Kondisi tersebut berpotensi menurunkan produktivitas sektor perikanan serta mengancam mata pencaharian masyarakat pesisir yang bergantung pada sumber daya kelautan. Selain itu, kerusakan ekosistem pesisir juga dapat berdampak pada sektor pariwisata bahari yang menjadi salah satu potensi daerah Banyuwangi. Oleh sebab itu, pengawasan lingkungan dan pengelolaan limbah secara berkelanjutan menjadi aspek penting dalam menjaga keseimbangan antara aktivitas industri dan kelestarian ekosistem laut.',
  },
]

const modules: Module[] = [
  {
    title: 'Pertambangan Emas dan Kelestarian Lingkungan Banyuwangi',
    text: 'Pengantar tentang hubungan aktivitas tambang emas PT Bumi Suksesindo, kawasan pesisir selatan Banyuwangi, dan pentingnya pengelolaan lingkungan berkelanjutan.',
    detail:
      `Pertambangan emas merupakan salah satu sektor industri yang berperan penting dalam mendukung kebutuhan ekonomi dan pembangunan. Namun, kegiatan pertambangan juga memiliki potensi menimbulkan dampak terhadap lingkungan apabila tidak dikelola secara bijaksana dan berkelanjutan.

Di Banyuwangi, aktivitas pertambangan emas oleh PT Bumi Suksesindo berada dekat dengan kawasan pesisir selatan yang memiliki ekosistem laut yang kaya dan penting bagi kehidupan masyarakat sekitar. Kedekatan lokasi tambang dengan laut memunculkan perhatian masyarakat terhadap kemungkinan dampak terhadap kualitas air laut, habitat biota laut, serta keseimbangan lingkungan.

Melalui media pembelajaran ini, peserta didik diajak memahami hubungan antara aktivitas pertambangan dan lingkungan hidup secara ilmiah, kritis, dan edukatif.

Narasi fitur maps: Lokasi pertambangan yang berada di dekat kawasan pantai memerlukan pengawasan lingkungan yang ketat agar kualitas ekosistem laut tetap terjaga.

Pada halaman ini dapat ditampilkan foto kawasan pertambangan dan pantai sekitar, peta interaktif lokasi tambang, serta penjelasan singkat tentang proses pertambangan emas.`,
    image: 'https://mmc.tirto.id/image/2024/10/26/proyek-tambang-emas-tujuh-bukit--2_ratio-16x9.jpg',
  },
  {
    title: 'Pencemaran Air Laut Akibat Aktivitas Pertambangan',
    text: 'Membahas risiko masuknya sedimen, bahan kimia, dan logam berat ke laut serta dampaknya bagi biota, nelayan, dan kesehatan manusia.',
    detail:
      `Pencemaran air laut adalah masuknya zat, material, atau limbah ke lingkungan laut sehingga menyebabkan perubahan kualitas air dan mengganggu keseimbangan ekosistem.

Dalam aktivitas pertambangan emas, terdapat risiko limbah berupa sedimen, bahan kimia, maupun logam berat terbawa aliran air menuju sungai dan laut. Jika tidak dikelola dengan baik, pencemaran dapat memengaruhi kehidupan biota laut seperti ikan, plankton, terumbu karang, dan tumbuhan laut.

Air laut yang tercemar dapat menyebabkan menurunnya kualitas habitat laut, terganggunya rantai makanan ekosistem, berkurangnya hasil tangkapan nelayan, dan risiko kesehatan bagi manusia.

Laut bukan tempat pembuangan limbah, melainkan sumber kehidupan bagi manusia dan makhluk hidup lainnya.

Ekosistem pesisir Banyuwangi memiliki kekayaan alam penting seperti terumbu karang, ikan dan biota laut, padang lamun, pantai, dan kawasan pesisir. Seluruh ekosistem tersebut sangat sensitif terhadap perubahan kualitas air.`,
    image:
      'data:image/webp;base64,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',
    reverse: true,
  },
  {
    title: 'Kepedulian Masyarakat terhadap Lingkungan',
    text: 'Menampilkan kekhawatiran orang tua, nelayan, dan masyarakat sekitar terhadap kesehatan lingkungan serta masa depan generasi berikutnya.',
    detail:
      `Masyarakat sekitar memiliki berbagai kekhawatiran terhadap dampak aktivitas pertambangan, terutama terhadap lingkungan dan kesehatan generasi mendatang.

Para orang tua berharap anak-anak mereka dapat tumbuh di lingkungan yang sehat, memiliki akses air bersih, dan tetap menikmati hasil alam yang lestari. Nelayan juga khawatir apabila pencemaran laut menyebabkan hasil tangkapan ikan menurun.

Selain itu, masyarakat berharap agar kegiatan pertambangan dilakukan dengan pengawasan lingkungan yang baik, pengelolaan limbah yang aman, serta adanya tanggung jawab terhadap alam dan kehidupan sekitar.

Kutipan reflektif: Lingkungan yang rusak hari ini dapat memengaruhi kehidupan generasi di masa depan.`,
    image:
      'https://www.insideindonesia.org/images/Edition159/Styawan2.jpg',
  },
  {
    title: 'Kawasan Penting yang Perlu Dijaga',
    text: 'Mengidentifikasi pantai, laut, terumbu karang, sumber air bersih, dan ruang hidup masyarakat sebagai wilayah yang perlu dilindungi.',
    detail:
      `Wilayah sekitar pesisir Banyuwangi memiliki banyak kawasan penting yang harus dilindungi karena berfungsi menjaga keseimbangan lingkungan dan kehidupan masyarakat.

Pantai dan laut menjadi habitat berbagai organisme laut sekaligus pelindung alami dari abrasi dan gelombang besar.

Terumbu karang merupakan rumah bagi banyak biota laut dan membantu menjaga keseimbangan ekosistem laut.

Sumber air bersih, baik air tanah maupun sungai, perlu dijaga agar tidak tercemar limbah yang berbahaya bagi kesehatan manusia.

Kawasan kehidupan masyarakat yang sehat mendukung aktivitas nelayan, pertanian, dan pariwisata.

Pesan edukatif: Menjaga lingkungan berarti menjaga sumber kehidupan.`,
    image: 'https://binaryculture.net/wp-content/uploads/2024/12/Ekosistem-Laut-1024x585.jpg',
    reverse: true,
  },
  {
    title: 'Belajar Fakta Ilmiah tentang Pertambangan dan Lingkungan',
    text: 'Literasi ilmiah tentang logam berat, kualitas air, pengujian laboratorium, dan cara membaca klaim lingkungan secara kritis.',
    detail:
      `Apa itu logam berat? Logam berat adalah unsur logam yang memiliki massa jenis tinggi dan dapat berbahaya apabila jumlahnya berlebihan di lingkungan. Contohnya merkuri (Hg), timbal (Pb), dan arsenik (As). Logam berat sulit terurai secara alami sehingga dapat menumpuk pada tubuh makhluk hidup.

Dampak logam berat dapat berupa penurunan kualitas air, kerusakan habitat laut, gangguan kesehatan manusia dan hewan, serta terganggunya rantai makanan laut.

Narasi grafik: Perbandingan kualitas air dapat menampilkan tingkat kekeruhan air, kandungan logam berat, pH air, serta jumlah biota laut sebelum dan sesudah aktivitas tambang.

Pernyataan interaktif: Tambang selalu merusak lingkungan. Penjelasan: Tidak semua aktivitas pertambangan selalu merusak lingkungan. Dampak lingkungan sangat dipengaruhi oleh cara pengelolaan tambang, pengolahan limbah, penggunaan teknologi ramah lingkungan, serta pengawasan yang dilakukan.

Pernyataan interaktif: Air yang terlihat jernih pasti aman. Penjelasan: Air yang terlihat bersih belum tentu bebas dari zat berbahaya seperti logam berat. Oleh karena itu diperlukan pengujian laboratorium untuk memastikan kualitas air.`,
    image:
      'https://tse2.mm.bing.net/th/id/OIP.Ybjz6desa4BTOR2ZSPzIBAHaEc?cb=thfvnextfalcon&rs=1&pid=ImgDetMain&o=7&rm=3',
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
                  <p className="m-0 font-['Source_Serif_4'] text-lg leading-relaxed text-[#e1e3e4]/85">
                    {activeMarker.text}
                  </p>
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
        className="relative overflow-hidden bg-[radial-gradient(circle_at_84%_18%,rgba(232,190,96,0.18),transparent_28%),radial-gradient(circle_at_12%_42%,rgba(228,138,70,0.14),transparent_24%),linear-gradient(180deg,#0e315a,#123d6f)] px-5 pt-20 sm:px-[5vw] lg:px-[72px] lg:pt-28"
        id="materi"
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-70" aria-hidden="true">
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
        </div>
        <motion.div
          className="relative z-10 mx-auto mb-16 text-center lg:mb-20"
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

        <div className="relative z-10 mx-auto mb-8 grid w-full max-w-[1280px] gap-20 lg:gap-32">
          {modules.map((item) => (
              <motion.article
                className={`relative grid items-center gap-10 overflow-hidden rounded-2xl border border-[#e8be60]/20 bg-[linear-gradient(135deg,rgba(18,61,111,0.82),rgba(14,49,90,0.48))] p-4 shadow-[0_30px_90px_rgba(0,0,0,0.24),inset_0_1px_0_rgba(232,190,96,0.16)] backdrop-blur-md before:absolute before:inset-x-8 before:top-0 before:h-px before:bg-linear-to-r before:from-transparent before:via-[#e8be60]/70 before:to-transparent md:p-6 lg:grid-cols-[minmax(0,1.02fr)_minmax(320px,0.98fr)] lg:gap-16 ${
                  item.reverse ? 'lg:grid-cols-[minmax(320px,0.98fr)_minmax(0,1.02fr)]' : ''
                }`}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.35 }}
                variants={reveal}
              >
                <motion.div
                  className={`relative overflow-hidden rounded-xl border border-[#e8be60]/20 bg-[#123d6f] shadow-[0_28px_70px_rgba(0,0,0,0.28)] after:absolute after:inset-0 after:bg-linear-to-t after:from-[#0e315a]/35 after:to-transparent ${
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
                  <span className="mb-3 inline-flex rounded-full border border-[#e8be60]/20 bg-[#e8be60]/10 px-3 py-1 font-['Space_Grotesk'] text-[0.68rem] font-bold uppercase tracking-[0.12em] text-[#e8be60]">
                    Modul Lingkungan
                  </span>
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
              className={`w-[min(900px,100%)] max-h-[88svh] overflow-hidden rounded-xl bg-[#0e315a]/95 shadow-[0_34px_100px_rgba(0,0,0,0.62),0_0_38px_rgba(232,190,96,0.16)] ${glassPanel}`}
              onClick={(event) => event.stopPropagation()}
              initial={{ opacity: 0, y: 34, scale: 0.86 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 500, damping: 20, mass: 0.8 }}
            >
              <img
                className="h-56 w-full object-cover sm:h-72"
                src={selectedModule.image}
                alt={selectedModule.title}
              />
              <div className="max-h-[calc(88svh-14rem)] overflow-y-auto p-6 [scrollbar-color:#e8be60_rgba(14,49,90,0.85)] [scrollbar-width:thin] sm:max-h-[calc(88svh-18rem)] sm:p-8 [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-[#0e315a]/80 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#e8be60]">
                <div className="mb-5 flex items-start justify-between gap-4">
                  <div>
                    <span className={eyebrow}>Materi Pembelajaran</span>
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
                <p className="mb-5 rounded-lg border border-[#e8be60]/15 bg-[#123d6f]/70 p-4 font-['Source_Serif_4'] text-lg leading-relaxed text-[#e1e3e4]/85">
                  {selectedModule.text}
                </p>
                <div className="space-y-4 border-l-2 border-[#e48a46] pl-4 font-['Source_Serif_4'] text-lg leading-relaxed text-[#f2d7bd]">
                  {selectedModule.detail.split('\n\n').map((paragraph) => (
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
            href="https://gabriellarg.my.canva.site/game-quiz-edukasi-taluna-jaga-laut"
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
              Scan atau klik untuk bermain
            </span>
          </motion.a>
        </div>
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

















