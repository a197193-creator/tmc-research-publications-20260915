// Bahasa Melayu copy keyed by Sheet1 sourceRow. Keep official study acronyms and institution names.
type MalayCopy = { titleBm: string; descriptionBm?: string; collaboratorsBm?: string };

const subcohort = (name: string, descriptionBm?: string) => ({
  titleBm: `Subkohort Mikrobiom – ${name}`,
  descriptionBm,
});

const ophthalmology = 'Jabatan Oftalmologi, Fakulti Perubatan, UKM.';
const surgery = 'Jabatan Pembedahan, HCTM.';

export const researchMalay: Record<number, MalayCopy> = {
  2: {
    titleBm: 'The Malaysian Cohort (TMC) – Pengumpulan Data',
    descriptionBm: 'Pengambilan peserta pada peringkat asas TMC bermula pada tahun 2006 dengan kajian rintis dan berterusan hingga tahun 2012. Pengambilan peserta seterusnya dijalankan untuk inisiatif penyelidikan baharu, termasuk projek CovGen.',
    collaboratorsBm: 'Lebih daripada 60 penyelidik Malaysia dari UM, UPM, USM, UMS, UiTM dan UniSZA, serta IKU–KKM, ACC, P3G, IHCC, AMED Jepun, University of Newcastle Australia, University of Oxford, University of Dundee dan rakan institusi dalam bidang serologi, mikrobiom, GWAS, pemakanan, penyakit berjangkit dan penemuan penanda biologi.',
  },
  3: { titleBm: 'Susulan TMC Fasa 1', descriptionBm: 'Fasa susulan yang disasarkan untuk tempoh 2013–2017 dan masih berjalan.' },
  4: { titleBm: 'Susulan TMC Fasa 2', descriptionBm: 'Fasa susulan yang dijalankan pada 2018–2020 dan masih berjalan.' },
  5: { titleBm: 'Susulan TMC Fasa 3–4', descriptionBm: 'Fasa susulan yang dijalankan pada 2021–2025 dan masih berjalan.' },
  6: { titleBm: 'Pengambilan Peserta TMC di Rumah', descriptionBm: 'Pengambilan peserta melalui lawatan ke rumah.' },
  7: {
    titleBm: 'Sistem Pengurusan Maklumat Diari Kesihatan (HeDIMS)',
    descriptionBm: 'Sistem berasaskan web ini menyokong susulan peserta melalui temu bual telefon secara berkala. Sistem ini merekodkan hasil panggilan dan maklumat kesihatan terkini, termasuk keadaan kesihatan, sejarah rawatan, ubat-ubatan, kemasukan ke hospital, diagnosis, prosedur dan fasiliti kesihatan yang dikunjungi.',
  },
  8: {
    titleBm: 'Kajian Retina TMC',
    descriptionBm: 'Kajian Retina TMC meneliti imej retina dalam projek PRIME serta kajian penyakit buah pinggang kronik, hipertensi, hiperkolesterolemia dan lupus eritematosus sistemik.',
  },
  9: {
    titleBm: 'Kajian Komposisi Badan TMC Menggunakan DXA',
    descriptionBm: 'Kajian ini menggunakan absorptiometri sinar-X dwi-tenaga (DXA) untuk menilai komposisi badan dan ketumpatan mineral tulang dalam kajian Oxford dan sarkopenia.',
  },
  10: {
    titleBm: 'Kajian Kemerosotan Kognitif Ringan TMC Menggunakan MoCA',
    descriptionBm: 'Kajian ini menggunakan Montreal Cognitive Assessment (MoCA) untuk menyaring peserta TMC bagi mengesan kemerosotan kognitif ringan.',
  },
  11: {
    titleBm: 'Ujian Imunokimia Darah Samar dalam Najis (IFOBT)',
    descriptionBm: 'Rangka kerja saringan kanser kolorektal ini merangkumi pengelasan risiko, pengedaran kit, pemprosesan makmal, kolonoskopi susulan, histopatologi, pengurusan data dan pautan ke biobank.',
  },
  12: { titleBm: 'IFOBT – TMC', descriptionBm: 'Saringan kanser kolorektal berskala besar dalam TMC menggunakan sampel najis, pengelasan risiko APCS dan kolonoskopi susulan bagi kes positif.' },
  13: { titleBm: 'IFOBT – Intervensi Komuniti', descriptionBm: 'Saringan kanser kolorektal, kolonoskopi susulan dan aktiviti kesedaran di tujuh komuniti PPR di Bandar Tun Razak.' },
  14: { titleBm: 'IFOBT – Pusat Kesejahteraan UMBI', descriptionBm: 'Perkhidmatan saringan iFOBT di Pusat Kesejahteraan UMBI untuk pengesanan awal, rujukan dan susulan.' },
  15: { titleBm: 'IFOBT – MOF', descriptionBm: 'Saringan kanser kolorektal dalam komuniti, kolonoskopi susulan dan aktiviti kesedaran dalam kalangan rakyat Malaysia.' },
  16: {
    titleBm: 'Kohort Pekerjaan TMC',
    descriptionBm: 'Kohort pekerjaan melibatkan FELDA, HCTM–UKM, Majlis Sukan Negara Malaysia, Agensi Kelayakan Malaysia, Kraftangan Malaysia, SIRIM, Kementerian Kewangan dan Perbadanan Tabung Pembangunan Kemahiran.',
  },
  17: {
    titleBm: 'Pendedahan Sepanjang Hayat kepada Jangkitan dan Profil Mikrobiom: Hubungan dan Kesan terhadap Penyakit Kronik dalam Kajian Berasaskan Populasi (MySerobiome)',
    descriptionBm: 'Kajian kebangsaan bernilai RM9.09 juta ini meneliti kesan pendedahan kepada jangkitan sepanjang hayat dan mikrobiom usus terhadap risiko penyakit kronik. Kajian ini menggabungkan pemprofilan mikrobiom bagi 3,000 sampel dengan kajian seroprevalens menggunakan 5,000 pasangan sampel serum.',
    collaboratorsBm: 'Lebih daripada 60 penyelidik dari UKM (UMBI, FPER dan FGG) serta UPM dalam bidang perubatan dalaman, psikiatri, kesihatan awam, pediatrik, pembedahan, obstetrik dan ginekologi, pergigian keluarga, diagnostik dan biosains kraniofasial serta biologi molekul.',
  },
  18: { titleBm: 'Pemprofilan Mikrobiom bagi 3,000 Sampel', descriptionBm: 'Data metagenomik shotgun berkedalaman rendah daripada platform NextSeq digabungkan dengan data klinikal TMC dan dianalisis menggunakan COSMOSID.' },
  19: { titleBm: 'Seroprevalens bagi 5,000 Pasangan Sampel Serum', descriptionBm: 'Panel antibodi multipleks untuk 51 patogen dibangunkan bersama Sengenics bagi mengkaji pendedahan kepada jangkitan dan risiko penyakit kronik.' },
  20: subcohort('Gangguan Spektrum Autisme'),
  21: subcohort('Penyakit Autoimun', 'Artritis reumatoid dan lupus eritematosus sistemik (SLE) tanpa nefritis.'),
  22: subcohort('Nefrologi', 'Nefritis lupus dan kumpulan nefrologi lain.'),
  23: subcohort('Kanser Kolorektal'),
  24: subcohort('Polip'),
  25: subcohort('Penyakit Neurodegeneratif', 'Penyakit Alzheimer dan demensia.'),
  26: subcohort('Obesiti'),
  27: subcohort('Obstetrik dan Ginekologi', 'Wanita hamil pada trimester pertama, kedua dan ketiga serta kumpulan perbandingan wanita yang tidak hamil.'),
  28: subcohort('Mikrobiom Mulut', 'Peserta dengan dan tanpa periodontitis.'),
  29: subcohort('Penyakit Tidak Berjangkit (NCD) dan Kumpulan Rujukan Sihat'),
  30: subcohort('Kemerosotan Kognitif Ringan'),
  31: subcohort('Kumpulan Kawalan Kanak-kanak Sihat'),
  32: {
    titleBm: 'Ke Arah Kesihatan Jitu di Malaysia: Penjujukan Genom Penuh Individu Sihat dan Berpenyakit (MyPrecise)',
    descriptionBm: 'Penjujukan genom penuh bagi 4,000 individu daripada 24 kelompok mengikut status kesihatan, keturunan dan penyakit menggunakan spesimen biobank TMC dan UMBI. Peserta baharu turut diambil daripada Kohort Kesihatan Oktogenarian dan komuniti Orang Asli.',
    collaboratorsBm: 'Prof. Datin Dr. Marina Mat Baki, Prof. Datin Dr. Norlinah Mohamed Ibrahim, Prof. Dr. Norlaila Mustafa, Dr. Izzatul’ Aliaa Baharuddin, Dr. Farin Masra, Prof. Madya Dr. Norazlin Kamal Nor, Dr. Yang Wai Wai, Prof. Madya Dr. Hasnah Toran, Prof. Madya Dr. Saharuddin Ahmad dan Dr. Nazrina Noor Azlan.',
  },
  33: { titleBm: 'Oktogenarian berusia lebih 80 tahun (sihat dan berpenyakit)' },
  34: { titleBm: 'Peserta TMC yang sihat tanpa penyakit tidak berjangkit daripada semua etnik' },
  35: { titleBm: 'Melayu Jawa (sihat dan berpenyakit)' },
  36: { titleBm: 'Melayu Bugis (sihat dan berpenyakit)' },
  37: { titleBm: 'Sepuluh subetnik Melayu lain', descriptionBm: 'Sepuluh peserta daripada setiap subetnik.' },
  38: { titleBm: 'Peserta Cina (sihat dan berpenyakit)' },
  39: { titleBm: 'Peserta India (sihat dan berpenyakit)' },
  40: { titleBm: 'Peserta Sikh (sihat dan berpenyakit)' },
  41: { titleBm: 'Peserta Sabah (sihat dan berpenyakit)' },
  42: { titleBm: 'Peserta Sarawak (sihat dan berpenyakit)' },
  43: { titleBm: 'Peserta Orang Asli (sihat dan berpenyakit)' },
  44: { titleBm: 'Hiperkolesterolemia familial' },
  45: { titleBm: 'Diabetes jenis 2' },
  46: { titleBm: 'Henti jantung secara tiba-tiba' },
  47: { titleBm: 'Lupus eritematosus sistemik dengan dan tanpa nefritis' },
  48: { titleBm: 'Penyakit jarang jumpa dalam kalangan kanak-kanak dan dewasa' },
  49: { titleBm: 'Kanser kolorektal pada usia muda dan peringkat awal' },
  50: { titleBm: 'Kanser paru-paru – varian germinal' },
  51: { titleBm: 'Kanser pankreas dan perut' },
  52: { titleBm: 'Kanser hati' },
  53: { titleBm: 'Kanser payudara, termasuk jenis tiga negatif' },
  54: { titleBm: 'Glioblastoma' },
  55: { titleBm: 'Kanser ginekologi', descriptionBm: 'Kanser ovari, endometrium dan serviks.' },
  56: { titleBm: 'Kanser tiroid' },
  57: {
    titleBm: 'Perubatan Jitu untuk Penghidap Diabetes – Malaysia–UK (PRIME)',
    descriptionBm: 'Projek perubatan jitu Malaysia–UK ini menggabungkan data retina, klinikal dan genomik daripada 5,000 peserta dengan diabetes jenis 2 untuk menambah baik ramalan risiko dan menyesuaikan rawatan mengikut keperluan individu.',
    collaboratorsBm: 'Sepuluh penyelidik dari Malaysia dan enam dari United Kingdom yang melibatkan UKM, IJN, KKM dan University of Dundee.',
  },
  58: {
    titleBm: 'Obesiti dan Penyakit Tidak Berjangkit di Malaysia: Kajian Pengimejan 6,000 Orang Dewasa dalam The Malaysian Cohort (Oxford)',
    descriptionBm: 'Kajian Malaysia–UK ini menggabungkan data klinikal, molekul dan pengimejan beresolusi tinggi menggunakan DXA dan MRI daripada sehingga 6,000 peserta dewasa TMC untuk mengkaji obesiti dan penyakit tidak berjangkit.',
    collaboratorsBm: 'Empat penyelidik Malaysia dari UKM dan empat penyelidik UK dari University of Oxford.',
  },
  59: {
    titleBm: 'Kohort COVID-19: Varian Genetik dan Faktor Risiko Perumah yang Berkaitan dengan Tahap Keterukan Jangkitan (COVGEN)',
    descriptionBm: 'Kajian kohort ini menggabungkan analisis biospesimen, pemprofilan risiko imunogenomik, susulan berstruktur dan pemetaan varian mengikut tahap keterukan untuk mengenal pasti faktor yang menentukan keterukan COVID-19 dan kesan COVID-19 berpanjangan.',
    collaboratorsBm: 'Rakan penyelidik UKM dari HCTM, jabatan di Fakulti Perubatan dan Pusat Kajian Kesihatan Komuniti (ReaCH) di Fakulti Sains Kesihatan, serta Pejabat Kesihatan dan Klinik Kesihatan Cheras, KKM.',
  },
  60: { titleBm: 'COVGEN – Fasa Akut', descriptionBm: 'Peserta diambil dari unit rawatan rapi, wad COVID dan pusat penilaian COVID di HCTM.' },
  61: { titleBm: 'COVGEN – Pesakit yang Terselamat', descriptionBm: 'Komponen kajian bagi pesakit yang terselamat daripada COVID-19.' },
  62: {
    titleBm: 'Menangani Obesiti: Intervensi dan Penggunaan Wearables ke Arah Komuniti Sihat Sejahtera dan MADANI (MOF)',
    descriptionBm: 'Inisiatif Komuniti@UniMADANI dengan peruntukan yang disenaraikan sebanyak RM135,000 ini menggabungkan intervensi gaya hidup, peranti boleh pakai dan aplikasi mudah alih untuk memantau parameter kesihatan.',
    collaboratorsBm: '16 penyelidik dari UKM (UMBI, FSK dan FPER) dan University of Oxford.',
  },
  63: { titleBm: 'TMC – MOF', descriptionBm: 'Komponen awal projek intervensi obesiti TMC.' },
  64: { titleBm: 'TMC – Susulan MOF', descriptionBm: 'Komponen susulan projek intervensi obesiti TMC.' },
  65: {
    titleBm: 'Perbezaan Diameter Salur Darah Retina antara Orang Dewasa di Malaysia dengan Hipertensi, Prahipertensi dan Tanpa Hipertensi (Retina-Hipertensi)',
    descriptionBm: 'Kajian TMC ini membandingkan diameter salur darah retina dalam kalangan orang dewasa dengan hipertensi, prahipertensi dan tanpa hipertensi.',
    collaboratorsBm: ophthalmology,
  },
  66: {
    titleBm: 'Perbezaan Diameter Salur Darah Retina antara Orang Dewasa di Malaysia dengan dan Tanpa Dislipidemia (Retina-Dislipidemia)',
    descriptionBm: 'Kajian TMC ini membandingkan diameter salur darah retina dalam kalangan orang dewasa dengan dan tanpa dislipidemia.',
    collaboratorsBm: ophthalmology,
  },
  67: {
    titleBm: 'Perbandingan Diameter Salur Darah Retina dalam Kalangan Pesakit Lupus Eritematosus Sistemik dengan dan Tanpa Nefritis Lupus (Retina-SLE)',
    descriptionBm: 'Kajian TMC ini membandingkan diameter salur darah retina dalam kalangan pesakit lupus eritematosus sistemik dengan dan tanpa nefritis lupus.',
    collaboratorsBm: 'Jabatan Oftalmologi, Fakulti Perubatan, UKM (Dr. Khairun Nisa).',
  },
  68: {
    titleBm: 'Perbandingan Diameter Salur Darah Retina dalam Kalangan Pesakit Diabetes Melitus Jenis 2 dengan dan Tanpa Penyakit Buah Pinggang Kronik (Retina-T2D W/CKD)',
    descriptionBm: 'Kajian lanjutan PRIME ini membandingkan diameter salur darah retina dalam kalangan penghidap diabetes jenis 2 dengan dan tanpa penyakit buah pinggang kronik.',
    collaboratorsBm: ophthalmology,
  },
  69: {
    titleBm: 'Ramalan Penyakit Kardiovaskular dalam Kalangan Peserta The Malaysian Cohort Menggunakan Elektrokardiogram (ECG)',
    descriptionBm: 'Kajian ini mengesan titik rujukan ECG secara automatik dan meramalkan penyakit kardiovaskular melalui pembelajaran mesin menggunakan 48 ciri ECG daripada rakaman asas TMC.',
    collaboratorsBm: 'Fakulti Kejuruteraan, Fakulti Sains Kesihatan, Institut Islam Hadhari dan UniKL.',
  },
  70: {
    titleBm: 'Pembangunan dan Pengesahan Soal Selidik Kekerapan Pengambilan Makanan Separa Kuantitatif (FFQ)',
    descriptionBm: 'Kajian ini menggunakan data daripada 803 peserta TMC untuk membangunkan soal selidik separa kuantitatif dengan 203 item tentang kekerapan pengambilan makanan. Kesahannya diuji melalui penilaian berulang terhadap pengambilan makanan dalam tempoh 24 jam bagi 64 peserta.',
    collaboratorsBm: 'Fakulti Sains Kesihatan UKM, Cyberjaya University College of Medical Sciences dan Universiti Sains Malaysia.',
  },
  71: {
    titleBm: 'Genom Malaysia (MyGenome)',
    descriptionBm: 'Projek penjujukan genom penuh berliputan tinggi yang pertama di Malaysia ini merangkumi 26 kumpulan subetnik. Penjujukan, bioinformatik dan analisis pengesahan silang digunakan untuk menghasilkan set data rujukan genomik kebangsaan.',
    collaboratorsBm: 'Malaysian Genomics Resource Centre Berhad dan MGI, dengan analisis perbandingan menggunakan panel 1000 Genomes Project, Korean Open Genomes dan SNP Pan-Asia.',
  },
  72: {
    titleBm: 'GWAS: Kajian Risiko Genetik Diabetes Jenis 2 dalam Kalangan Pelbagai Etnik di Malaysia (GWAS)',
    descriptionBm: 'Kajian risiko genetik diabetes jenis 2 dalam kalangan pelbagai etnik di Malaysia menggunakan platform Metabochip.',
    collaboratorsBm: 'Newcastle University Australia.',
  },
  73: {
    titleBm: 'Projek Penjujukan 5,000 Genom untuk Kajian Kematian akibat Kanser dan Hipertensi',
    descriptionBm: 'Penjujukan genom menggunakan sampel simpanan biobank TMC yang dipilih daripada kes kematian dan hipertensi.',
    collaboratorsBm: 'Tidak disenaraikan dalam indeks projek',
  },
  74: {
    titleBm: 'Pembangunan Asai Imunopendarfluor untuk Mengesan Antibodi IgM terhadap Virus Nipah Menggunakan Sel HeLa yang Mengekspresikan Nukleoprotein Rekombinan',
    descriptionBm: 'Pembangunan dan pengesahan asai imunopendarfluor menggunakan sel HeLa yang mengekspresikan NiV-N untuk mengesan antibodi IgM terhadap virus Nipah pada peringkat awal.',
    collaboratorsBm: 'National Institute of Infectious Diseases, Jepun, Australian Animal Health Laboratory, Australia dan Research Institute for Tropical Medicine, Filipina.',
  },
  75: {
    titleBm: 'Prevalens Hepatitis B dan C Kronik di Malaysia pada Tahun 2018',
    descriptionBm: 'Kajian ini menganggarkan seroprevalens hepatitis B dan C di peringkat kebangsaan untuk menyokong saringan bersasar dan usaha menghapuskan hepatitis di Malaysia.',
    collaboratorsBm: 'Kementerian Kesihatan Malaysia (NIH–IKU).',
  },
  76: {
    titleBm: 'Analisis NT-proBNP dan Troponin',
    descriptionBm: 'Kajian lanjutan PRIME ini menganalisis penanda biologi jantung NT-proBNP dan troponin.',
    collaboratorsBm: 'University of Dundee, United Kingdom.',
  },
  77: {
    titleBm: 'Penanda Molekul dan Laluan Mekanisme yang Berkaitan dengan Risiko Sarkopenia dalam Kalangan Pesakit yang Menjalani Pembedahan Bariatrik Metabolik (Sarkopenia)',
    descriptionBm: 'Kajian sarkopenia dalam kalangan pesakit yang menjalani pembedahan bariatrik metabolik ini menggunakan dinamometer untuk mengukur kekuatan genggaman tangan.',
    collaboratorsBm: surgery,
  },
  78: {
    titleBm: 'Hubungan antara Komposisi Lemak Badan dan Ketumpatan Mineral Tulang Selepas Pembedahan Bariatrik Metabolik di Malaysia: Kajian Kohort Prospektif (Kesihatan Tulang)',
    descriptionBm: 'Jabatan Pembedahan HCTM dan TMC–UMBI menjalankan kajian prospektif menggunakan penilaian DXA bersiri untuk menilai komposisi badan dan ketumpatan mineral tulang orang dewasa yang menjalani pembedahan bariatrik metabolik. Imbasan dijalankan di Makmal DEXA MYCRO mengikut prosedur TMC dan kerangka etika yang diluluskan.',
    collaboratorsBm: surgery,
  },
  79: {
    titleBm: 'Genetik Kematian Jantung Mengejut',
    descriptionBm: 'Kajian ini menganalisis 174 gen berkaitan jantung melalui penjujukan generasi baharu menggunakan sampel simpanan TMC untuk mengenal pasti mutasi genetik yang menyumbang kepada kematian jantung mengejut dan menyokong saringan awal ahli keluarga.',
    collaboratorsBm: 'UMBI–UKM dan Institut Jantung Negara.',
  },
};
