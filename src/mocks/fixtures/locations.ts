import { ZONING_STATUS } from '@/constants/statuses';
import { daysAgo } from '@/mocks/utils';
import type { LocationResponse, ZoningStatusResponse } from '@/models/Location';

type LocDef = { code: string; name: string; children?: LocDef[] };

const DATA: LocDef[] = [
  {
    code: '34',
    name: 'İstanbul',
    children: [
      {
        code: '34-KADIKOY',
        name: 'Kadıköy',
        children: [
          { code: '34-KAD-CAD', name: 'Caddebostan' },
          { code: '34-KAD-FEN', name: 'Fenerbahçe' },
          { code: '34-KAD-SUA', name: 'Suadiye' },
        ],
      },
      {
        code: '34-BESIKTAS',
        name: 'Beşiktaş',
        children: [
          { code: '34-BES-LEV', name: 'Levent' },
          { code: '34-BES-ETI', name: 'Etiler' },
        ],
      },
      {
        code: '34-SILIVRI',
        name: 'Silivri',
        children: [
          { code: '34-SIL-SEL', name: 'Selimpaşa' },
          { code: '34-SIL-GUM', name: 'Gümüşyaka' },
        ],
      },
    ],
  },
  {
    code: '06',
    name: 'Ankara',
    children: [
      {
        code: '06-CANKAYA',
        name: 'Çankaya',
        children: [
          { code: '06-CAN-KAV', name: 'Kavaklıdere' },
          { code: '06-CAN-BAH', name: 'Bahçelievler' },
        ],
      },
      {
        code: '06-POLATLI',
        name: 'Polatlı',
        children: [
          { code: '06-POL-MER', name: 'Merkez' },
          { code: '06-POL-SIV', name: 'Sivri' },
        ],
      },
    ],
  },
  {
    code: '35',
    name: 'İzmir',
    children: [
      {
        code: '35-URLA',
        name: 'Urla',
        children: [
          { code: '35-URL-ZEY', name: 'Zeytinalanı' },
          { code: '35-URL-KOK', name: 'Kokluca' },
        ],
      },
      {
        code: '35-CESME',
        name: 'Çeşme',
        children: [
          { code: '35-CES-ALA', name: 'Alaçatı' },
          { code: '35-CES-DAL', name: 'Dalyan' },
        ],
      },
    ],
  },
];

const flatten = (): LocationResponse[] => {
  const out: LocationResponse[] = [];
  const now = daysAgo(100);
  const visit = (
    def: LocDef,
    level: 'province' | 'district' | 'neighborhood',
    parentId: string | null,
  ) => {
    const id = `loc_${def.code}`;
    out.push({
      id,
      code: def.code,
      name: def.name,
      level,
      parent_id: parentId,
      child_count: def.children?.length ?? 0,
      created_at: now,
      updated_at: now,
    });
    if (def.children) {
      const childLevel = level === 'province' ? 'district' : 'neighborhood';
      for (const c of def.children) visit(c, childLevel, id);
    }
  };
  for (const p of DATA) visit(p, 'province', null);
  return out;
};

export const LOCATIONS_FIXTURE: LocationResponse[] = flatten();

export const ZONINGS_FIXTURE: ZoningStatusResponse[] = [
  {
    id: 'zon_imarli',
    code: ZONING_STATUS.IMARLI,
    name_tr: 'İmarlı',
    name_en: 'Zoned',
    description_tr: 'Yapı izni verilebilecek imar planı bulunan arsa',
    description_en: 'Land with a zoning plan that permits construction',
    is_active: true,
    created_at: daysAgo(500),
    updated_at: daysAgo(100),
  },
  {
    id: 'zon_imarsiz',
    code: ZONING_STATUS.IMARSIZ,
    name_tr: 'İmarsız',
    name_en: 'Unzoned',
    description_tr: 'İmar planı bulunmayan arsa',
    description_en: 'Land without a zoning plan',
    is_active: true,
    created_at: daysAgo(500),
    updated_at: daysAgo(100),
  },
  {
    id: 'zon_koy',
    code: ZONING_STATUS.KOY_YERLESIK,
    name_tr: 'Köy Yerleşik Alanı',
    name_en: 'Village Settlement',
    description_tr: 'Köy yerleşik alan sınırları içindeki arsa',
    description_en: 'Land within village settlement boundaries',
    is_active: true,
    created_at: daysAgo(500),
    updated_at: daysAgo(100),
  },
  {
    id: 'zon_ihtilaf',
    code: ZONING_STATUS.IHTILAFLI,
    name_tr: 'İhtilaflı',
    name_en: 'Disputed',
    description_tr: 'Hukuki ihtilafı bulunan arsa',
    description_en: 'Land with pending legal disputes',
    is_active: true,
    created_at: daysAgo(500),
    updated_at: daysAgo(100),
  },
  {
    id: 'zon_tarim',
    code: ZONING_STATUS.TARIM,
    name_tr: 'Tarım',
    name_en: 'Agricultural',
    description_tr: 'Tarım arazisi',
    description_en: 'Agricultural land',
    is_active: true,
    created_at: daysAgo(500),
    updated_at: daysAgo(100),
  },
];
