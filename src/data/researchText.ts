import type { Language, ResearchInitiativeItem, ResearchSubProject } from '../types';

const labels: Record<string, string> = {
  All: 'Semua',
  'Cohort Infrastructure': 'Infrastruktur Kohort',
  'Infection & Microbiome': 'Jangkitan & Mikrobiom',
  Genomics: 'Genomik',
  Cardiometabolic: 'Kardiometabolik',
  'Cancer Screening': 'Saringan Kanser',
  'Imaging & Biomarkers': 'Pengimejan & Penanda Biologi',
  'Lifestyle & Nutrition': 'Gaya Hidup & Pemakanan',
  Active: 'Sedang berjalan',
  Completed: 'Selesai',
  'Follow-Up Phase': 'Fasa susulan',
  'Not listed': 'Tidak disenaraikan',
  'Not listed in the project index': 'Tidak disenaraikan dalam indeks projek',
  'See component projects': 'Lihat komponen projek',
  'UMBI revenue-generation initiative': 'Inisiatif penjanaan pendapatan UMBI',
  'Collaborator project': 'Projek kerjasama',
  Recruitment: 'Pengambilan peserta',
  'Database and biobank': 'Pangkalan data dan biobank',
  'Recruitment and biobank': 'Pengambilan peserta dan biobank',
  'Genomic Medicine & Metabolics': 'Perubatan Genomik & Metabolisme',
  'Neurology & Cognitive Health': 'Neurologi & Kesihatan Kognitif',
  'Infectious Diseases & Immunology': 'Penyakit Berjangkit & Imunologi',
  'Cancer & Screening': 'Kanser & Saringan',
  'Cardiovascular & Renal Health': 'Kesihatan Kardiovaskular & Buah Pinggang',
  'Cohort Methods & Digital Health': 'Kaedah Kajian Kohort & Kesihatan Digital',
  'Population Health & Lifestyle': 'Kesihatan Populasi & Gaya Hidup',
  Published: 'Diterbitkan',
  Accepted: 'Diterima',
  'Research article': 'Artikel penyelidikan',
  'Review article': 'Artikel ulasan',
  'Short Communication': 'Komunikasi ringkas',
  'Mini Review': 'Ulasan ringkas',
  Book: 'Buku',
  Abstract: 'Abstrak',
  'Abstract (E-poster)': 'Abstrak (e-poster)',
  'Abstract (Poster)': 'Abstrak (poster)',
  'Abstract (Oral)': 'Abstrak (lisan)',
  'Letter to The Editor': 'Surat kepada editor',
  Supplement: 'Suplemen',
};

export const researchLabel = (text: string, lang: Language) =>
  lang === 'bm' ? labels[text] ?? text : text;

function period(text: string) {
  return researchLabel(text, 'bm')
    .replace(/\bOngoing\b/g, 'Masih berjalan')
    .replace('(day not listed)', '(hari tidak dinyatakan)')
    .replace(/\(([^()]+) listed\)/g, '(tarikh yang disenaraikan $1)')
    .replace(/\bAug\b/g, 'Ogos').replace(/\bDec\b/g, 'Dis');
}

// Localise a copy for display. Navigation, filters and history retain the original record.
export function projectText(project: ResearchInitiativeItem, lang: Language): ResearchInitiativeItem {
  if (lang === 'en') return project;
  return {
    ...project,
    title: project.titleBm || project.title,
    description: project.descriptionBm || project.description,
    collaborators: project.collaboratorsBm || project.collaborators,
    duration: period(project.duration),
    funding: researchLabel(project.funding, lang),
    participantDataSource: researchLabel(project.participantDataSource, lang),
    targetedParticipants: researchLabel(project.targetedParticipants, lang),
    subProjects: project.subProjects?.map(item => ({
      ...item,
      title: item.titleBm || item.title,
      description: item.descriptionBm || item.description,
      duration: item.duration && period(item.duration),
      targetedParticipants: item.targetedParticipants && researchLabel(item.targetedParticipants, lang),
      funding: item.funding && researchLabel(item.funding, lang),
    })),
  };
}

function matches(text: (string | undefined)[], query: string) {
  return text.some(value => value?.toLowerCase().includes(query));
}

export function matchingComponent(project: ResearchInitiativeItem, query: string): ResearchSubProject | undefined {
  return query ? project.subProjects?.find(item =>
    matches([item.title, item.titleBm, item.description, item.descriptionBm], query)
  ) : undefined;
}

export function matchesProject(project: ResearchInitiativeItem, query: string) {
  return !query || matches([
    project.title, project.titleBm, project.description, project.descriptionBm,
    project.collaborators, project.collaboratorsBm, project.duration,
    ...[project.category, project.funding, project.participantDataSource]
      .flatMap(value => [value, researchLabel(value, 'bm')]),
  ], query) || Boolean(matchingComponent(project, query));
}
