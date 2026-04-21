import { ROLES } from '@/constants/roles';
import { USER_STATUS } from '@/constants/statuses';
import { daysAgo } from '@/mocks/utils';
import type { UserResponse } from '@/models/User';

const TURKISH_FIRST = [
  'Ahmet',
  'Mehmet',
  'Ayşe',
  'Fatma',
  'Mustafa',
  'Hatice',
  'Emine',
  'Ali',
  'Hüseyin',
  'Zeynep',
  'İbrahim',
  'Elif',
  'Yusuf',
  'Hakan',
  'Merve',
  'Serkan',
  'Ceren',
  'Burak',
  'Selin',
  'Okan',
  'Gizem',
  'Kaan',
  'Büşra',
  'Cem',
  'Ecem',
  'Emre',
  'Deniz',
  'Murat',
  'Pınar',
  'Özlem',
];

const TURKISH_LAST = [
  'Yılmaz',
  'Kaya',
  'Demir',
  'Şahin',
  'Çelik',
  'Yıldız',
  'Öztürk',
  'Aydın',
  'Özdemir',
  'Arslan',
  'Doğan',
  'Kılıç',
  'Aslan',
  'Çetin',
  'Kara',
  'Koç',
  'Kurt',
  'Özkan',
  'Şimşek',
  'Polat',
];

const pick = <T>(arr: readonly T[], i: number): T => arr[i % arr.length] as T;

const buildUser = (i: number): UserResponse => {
  const first = pick(TURKISH_FIRST, i);
  const last = pick(TURKISH_LAST, Math.floor(i / 3));
  const fullName = `${first} ${last}`;
  const email = `${first.toLocaleLowerCase('tr')}.${last.toLocaleLowerCase('tr')}${i}@example.com`
    .replaceAll('ı', 'i')
    .replaceAll('ş', 's')
    .replaceAll('ç', 'c')
    .replaceAll('ğ', 'g')
    .replaceAll('ü', 'u')
    .replaceAll('ö', 'o');
  return {
    id: `usr_${1000 + i}`,
    email,
    full_name: fullName,
    phone: `+90 5${(30 + (i % 9)).toString()} ${(100 + ((i * 37) % 900))
      .toString()
      .padStart(3, '0')} ${(1000 + ((i * 91) % 9000)).toString().padStart(4, '0')}`,
    role: ROLES.END_USER,
    status:
      i % 13 === 0
        ? USER_STATUS.BANNED
        : i % 7 === 0
          ? USER_STATUS.PENDING_VERIFICATION
          : USER_STATUS.ACTIVE,
    avatar_url: null,
    email_verified: i % 5 !== 0,
    phone_verified: i % 4 !== 0,
    listing_count: (i * 3) % 12,
    created_at: daysAgo(((i * 5) % 365) + 1),
    updated_at: daysAgo(i % 30),
    last_login_at: i % 11 === 0 ? null : daysAgo(i % 15),
    banned_until: i % 13 === 0 ? new Date(Date.now() + 7 * 86_400_000).toISOString() : null,
    ban_reason: i % 13 === 0 ? 'Spam ilan paylaşımı' : null,
  };
};

export const ADMIN_USER: UserResponse = {
  id: 'usr_admin',
  email: 'admin@aperant.test',
  full_name: 'Aperant Yönetici',
  phone: '+90 555 123 4567',
  role: ROLES.SUPER_ADMIN,
  status: USER_STATUS.ACTIVE,
  avatar_url: null,
  email_verified: true,
  phone_verified: true,
  listing_count: 0,
  created_at: daysAgo(400),
  updated_at: daysAgo(1),
  last_login_at: new Date().toISOString(),
  banned_until: null,
  ban_reason: null,
};

export const MODERATOR_USER: UserResponse = {
  ...ADMIN_USER,
  id: 'usr_mod',
  email: 'moderator@aperant.test',
  full_name: 'Moderatör Kullanıcı',
  role: ROLES.MODERATOR,
};

export const USERS_FIXTURE: UserResponse[] = [
  ADMIN_USER,
  MODERATOR_USER,
  ...Array.from({ length: 60 }, (_, i) => buildUser(i)),
];
