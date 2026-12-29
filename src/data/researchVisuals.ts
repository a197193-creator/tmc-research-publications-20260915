import { portalAsset } from '../utils/portalRuntime';
import { ResearchInitiativeItem } from '../types';

interface ResearchVisual {
  image: string;
  imageAlt: Record<'en' | 'bm', string>;
  imageCaption?: {
    en: string;
    bm: string;
  };
  categoryBg: string;
  categoryText: string;
}

const biobankVisual: ResearchVisual = {
  image: portalAsset("/assets/biobank-tank-room.jpg"),
  imageAlt: { en: 'TMC biobank cryogenic storage facility at UMBI UKM', bm: 'Kemudahan penyimpanan kriogenik biobank TMC di UMBI UKM' },
  categoryBg: 'bg-ukm-navy',
  categoryText: 'text-white',
};

const laboratoryVisual: ResearchVisual = {
  image: portalAsset("/assets/umbi-laboratory-bench.webp"),
  imageAlt: { en: 'Archival UMBI laboratory bench with instruments and blue storage cabinets, 2016', bm: 'Meja makmal UMBI dengan peralatan dan kabinet biru dalam foto arkib tahun 2016' },
  imageCaption: {
    en: 'UMBI laboratory archive (2016). Representative facility image; not a photograph of this specific project.',
    bm: 'Arkib makmal UMBI (2016). Imej kemudahan sebagai ilustrasi; bukan foto projek khusus ini.',
  },
  categoryBg: biobankVisual.categoryBg,
  categoryText: biobankVisual.categoryText,
};

const clinicalVisual: ResearchVisual = {
  image: portalAsset("/assets/visit-fundus-photography.jpg"),
  imageAlt: { en: 'Fundus photography examination supporting TMC clinical research at UMBI UKM', bm: 'Pemeriksaan fotografi fundus untuk penyelidikan klinikal TMC di UMBI UKM' },
  categoryBg: 'bg-ukm-crimson',
  categoryText: 'text-white',
};

const lifestyleVisual: ResearchVisual = {
  image: portalAsset("/assets/visit-biophysical-measurement.jpg"),
  imageAlt: { en: 'Biophysical assessment supporting TMC lifestyle and nutrition research at UMBI UKM', bm: 'Penilaian biofizikal untuk kajian gaya hidup dan pemakanan TMC di UMBI UKM' },
  categoryBg: 'bg-ukm-gold',
  categoryText: 'text-slate-950',
};

const projectVisuals: Record<string, ResearchVisual> = {
  'proj-2': {
    image: portalAsset("/assets/biobank-sample-tubes.jpg"),
    imageAlt: { en: 'Barcoded biobank sample tubes supporting infection and microbiome research at UMBI UKM', bm: 'Tiub sampel biobank berkod bar untuk kajian jangkitan dan mikrobiom di UMBI UKM' },
    imageCaption: {
      en: 'Biobank sample tubes supporting MySerobiome research at UMBI UKM',
      bm: 'Tiub sampel biobank yang menyokong penyelidikan MySerobiome di UMBI UKM',
    },
    categoryBg: biobankVisual.categoryBg,
    categoryText: biobankVisual.categoryText,
  },
  'proj-3': {
    image: portalAsset("/assets/myprecise-sequencing-laboratory.png"),
    imageAlt: { en: 'Genome-sequencing equipment used to support the MyPrecise project at UMBI UKM', bm: 'Peralatan penjujukan genom untuk projek MyPrecise di UMBI UKM' },
    imageCaption: {
      en: 'Genome-sequencing laboratory supporting the MyPrecise project at UMBI UKM',
      bm: 'Makmal penjujukan genom yang menyokong projek MyPrecise di UMBI UKM',
    },
    categoryBg: biobankVisual.categoryBg,
    categoryText: biobankVisual.categoryText,
  },
  'proj-4': {
    image: portalAsset("/assets/visit-fundus-photography.jpg"),
    imageAlt: { en: 'Fundus photography examination supporting retinal data collection at UMBI UKM', bm: 'Pemeriksaan fotografi fundus untuk pengumpulan data retina di UMBI UKM' },
    imageCaption: {
      en: 'Fundus photography supporting retinal data collection for PRIME at UMBI UKM',
      bm: 'Fotografi fundus yang menyokong pengumpulan data retina untuk PRIME di UMBI UKM',
    },
    categoryBg: clinicalVisual.categoryBg,
    categoryText: clinicalVisual.categoryText,
  },
  'proj-7': {
    image: portalAsset("/assets/visit-biophysical-measurement.jpg"),
    imageAlt: { en: 'TMC participant undergoing a biophysical assessment for lifestyle research at UMBI UKM', bm: 'Peserta TMC menjalani penilaian biofizikal bagi kajian gaya hidup di UMBI UKM' },
    imageCaption: {
      en: 'Biophysical assessment supporting TMC lifestyle and obesity research at UMBI UKM',
      bm: 'Penilaian biofizikal yang menyokong penyelidikan gaya hidup dan obesiti TMC di UMBI UKM',
    },
    categoryBg: lifestyleVisual.categoryBg,
    categoryText: lifestyleVisual.categoryText,
  },
  'proj-20': {
    image: portalAsset("/assets/visit-dexa.jpg"),
    imageAlt: { en: 'DXA assessment supporting sarcopenia and metabolic research at UMBI UKM', bm: 'Penilaian DXA untuk kajian sarkopenia dan metabolisme di UMBI UKM' },
    imageCaption: {
      en: 'Body-composition assessment supporting sarcopenia research at UMBI UKM',
      bm: 'Penilaian komposisi badan yang menyokong penyelidikan sarkopenia di UMBI UKM',
    },
    categoryBg: lifestyleVisual.categoryBg,
    categoryText: lifestyleVisual.categoryText,
  },
};

export const getResearchVisual = (
  category: ResearchInitiativeItem['category'],
  projectId?: ResearchInitiativeItem['id']
): ResearchVisual => {
  if (projectId && projectVisuals[projectId]) return projectVisuals[projectId];
  if (category === 'Genomics') return laboratoryVisual;
  if (category === 'Lifestyle & Nutrition') return lifestyleVisual;
  if (
    category === 'Cardiometabolic' ||
    category === 'Cancer Screening' ||
    category === 'Imaging & Biomarkers'
  ) {
    return clinicalVisual;
  }
  return biobankVisual;
};
