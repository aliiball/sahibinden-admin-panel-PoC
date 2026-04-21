import { LISTING_STATUS, ZONING_STATUS } from '@/constants/statuses';
import { CATEGORIES_FIXTURE } from '@/mocks/fixtures/categories';
import { LOCATIONS_FIXTURE } from '@/mocks/fixtures/locations';
import { USERS_FIXTURE } from '@/mocks/fixtures/users';
import { daysAgo } from '@/mocks/utils';
import type { ListingResponse } from '@/models/Listing';
import type { MediaResponse } from '@/models/Media';

const NEIGHBORHOODS = LOCATIONS_FIXTURE.filter((l) => l.level === 'neighborhood');

const TITLES = [
  'Deniz Manzaralı İmarlı Arsa',
  'Şehir Merkezinde Yatırımlık Parsel',
  'Doğayla İç İçe Bağ Evi Arazisi',
  'E-5 Cephe Ticari Arsa',
  'Tarla Vasıflı Yatırım Fırsatı',
  'Villa İmarlı Arsa',
  'Sanayi Bölgesi Yakını Arsa',
  'Organize Sanayi Komşusu Parsel',
  'Mevzii İmarlı Arsa',
  'Turizm Teşvikli Sahil Arsası',
  'Zeytinlik İçinde Huzurlu Arazi',
  'Müstakil Tapulu Arsa',
  'Yatırımcısına Fırsat Arsa',
  'İmar Barışlı Arsa',
  'Köy İçi Yerleşik Arsa',
  'Bahçeli Ev Yapmaya Uygun Tarla',
  'Sahile Yürüme Mesafesinde Arsa',
  'Yola Cepheli Geniş Parsel',
  'Manzara Garantili Yamaç Arsa',
  'Hazır Projeli Arsa',
];

const STATUSES = [
  LISTING_STATUS.APPROVED,
  LISTING_STATUS.APPROVED,
  LISTING_STATUS.APPROVED,
  LISTING_STATUS.PENDING,
  LISTING_STATUS.PENDING,
  LISTING_STATUS.REJECTED,
  LISTING_STATUS.EXPIRED,
] as const;

const ZONINGS = [
  ZONING_STATUS.IMARLI,
  ZONING_STATUS.IMARLI,
  ZONING_STATUS.IMARSIZ,
  ZONING_STATUS.KOY_YERLESIK,
  ZONING_STATUS.TARIM,
  ZONING_STATUS.IHTILAFLI,
] as const;

const pick = <T>(arr: readonly T[], i: number): T => arr[i % arr.length] as T;

const media = (listingId: string, count: number): MediaResponse[] =>
  Array.from({ length: count }, (_, i) => ({
    id: `med_${listingId}_${i}`,
    listing_id: listingId,
    url: `https://picsum.photos/seed/${listingId}_${i}/800/600`,
    type: 'image' as const,
    alt: `Görsel ${i + 1}`,
    sort_order: i,
    created_at: daysAgo(30),
  }));

export const LISTINGS_FIXTURE: ListingResponse[] = Array.from({ length: 80 }, (_, i) => {
  const id = `lst_${2000 + i}`;
  const category = pick(CATEGORIES_FIXTURE, i);
  const location = pick(NEIGHBORHOODS, i);
  const owner = pick(USERS_FIXTURE.slice(2), i);
  const status = pick(STATUSES, i);
  const zoning = pick(ZONINGS, i);
  const price = 250_000 + ((i * 175_000) % 9_750_000);
  const area = 300 + ((i * 137) % 9_700);
  const approved = status === LISTING_STATUS.APPROVED;
  return {
    id,
    title: `${pick(TITLES, i)} — ${location.name}`,
    description: `${category.name_tr} niteliğinde ${area} m² ${pick(TITLES, i + 1).toLocaleLowerCase('tr')}. ${zoning === ZONING_STATUS.IMARLI ? 'İmar durumu hazır, tapu devrine uygun.' : 'İmar bilgisi için belediye kaydı kontrol edilmelidir.'}`,
    price,
    currency: 'TRY',
    category_id: category.id,
    location_id: location.id,
    area_m2: area,
    zoning_status: zoning,
    id_: undefined,
    status,
    owner_id: owner.id,
    owner_name: owner.full_name,
    view_count: (i * 73) % 5000,
    favorite_count: (i * 11) % 200,
    is_featured: i % 7 === 0,
    featured_until: i % 7 === 0 ? new Date(Date.now() + 14 * 86_400_000).toISOString() : null,
    media: media(id, 2 + (i % 4)),
    created_at: daysAgo(((i * 3) % 200) + 1),
    updated_at: daysAgo(i % 20),
    approved_at: approved ? daysAgo(i % 15) : null,
    approved_by: approved ? 'usr_admin' : null,
    rejection_reason: status === LISTING_STATUS.REJECTED ? 'İlan görselleri yetersiz' : null,
  } as ListingResponse;
});
