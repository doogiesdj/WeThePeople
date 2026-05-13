import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  // ── Regions (17 시도) ────────────────────────────────────────────────────
  const regions = [
    { code: 'SEOUL',    label: '서울특별시',        level: 1, sortOrder: 1 },
    { code: 'BUSAN',    label: '부산광역시',          level: 1, sortOrder: 2 },
    { code: 'DAEGU',    label: '대구광역시',          level: 1, sortOrder: 3 },
    { code: 'INCHEON',  label: '인천광역시',          level: 1, sortOrder: 4 },
    { code: 'GWANGJU',  label: '광주광역시',          level: 1, sortOrder: 5 },
    { code: 'DAEJEON',  label: '대전광역시',          level: 1, sortOrder: 6 },
    { code: 'ULSAN',    label: '울산광역시',          level: 1, sortOrder: 7 },
    { code: 'SEJONG',   label: '세종특별자치시',      level: 1, sortOrder: 8 },
    { code: 'GYEONGGI', label: '경기도',              level: 1, sortOrder: 9 },
    { code: 'GANGWON',  label: '강원특별자치도',      level: 1, sortOrder: 10 },
    { code: 'CHUNGBUK', label: '충청북도',            level: 1, sortOrder: 11 },
    { code: 'CHUNGNAM', label: '충청남도',            level: 1, sortOrder: 12 },
    { code: 'JEONBUK',  label: '전북특별자치도',      level: 1, sortOrder: 13 },
    { code: 'JEONNAM',  label: '전라남도',            level: 1, sortOrder: 14 },
    { code: 'GYEONGBUK',label: '경상북도',            level: 1, sortOrder: 15 },
    { code: 'GYEONGNAM',label: '경상남도',            level: 1, sortOrder: 16 },
    { code: 'JEJU',     label: '제주특별자치도',      level: 1, sortOrder: 17 },
  ];

  for (const region of regions) {
    await prisma.region.upsert({
      where: { code: region.code },
      update: { label: region.label },
      create: region,
    });
  }
  console.log(`✓ ${regions.length}개 지역 시드 완료`);

  // ── Categories ───────────────────────────────────────────────────────────
  const categories = [
    // L1
    { code: 'GOV', label: '정부·정치',      level: 1, parentCode: null, sortOrder: 1 },
    { code: 'SOC', label: '사회·인권',      level: 1, parentCode: null, sortOrder: 2 },
    { code: 'EDU', label: '교육',            level: 1, parentCode: null, sortOrder: 3 },
    { code: 'HEL', label: '보건·복지',      level: 1, parentCode: null, sortOrder: 4 },
    { code: 'ENV', label: '환경·기후',      level: 1, parentCode: null, sortOrder: 5 },
    { code: 'ANI', label: '동물',            level: 1, parentCode: null, sortOrder: 6 },
    { code: 'LAB', label: '노동·경제·기업', level: 1, parentCode: null, sortOrder: 7 },
    { code: 'JUS', label: '사법·안전',      level: 1, parentCode: null, sortOrder: 8 },
    { code: 'TEC', label: '기술·디지털',    level: 1, parentCode: null, sortOrder: 9 },
    { code: 'COM', label: '지역사회·생활',  level: 1, parentCode: null, sortOrder: 10 },
    { code: 'MIX', label: '복합이슈',        level: 1, parentCode: null, sortOrder: 11 },
    { code: 'UNC', label: '미분류',          level: 1, parentCode: null, sortOrder: 12 },
    { code: 'REV', label: '검토대기',        level: 1, parentCode: null, sortOrder: 13 },
    // GOV L2
    { code: 'GOV_CENTRAL',      label: '중앙정부',        level: 2, parentCode: 'GOV', sortOrder: 1 },
    { code: 'GOV_LOCAL',        label: '지방정부',        level: 2, parentCode: 'GOV', sortOrder: 2 },
    { code: 'GOV_LEGISLATION',  label: '입법/법률개정',   level: 2, parentCode: 'GOV', sortOrder: 3 },
    { code: 'GOV_ADMIN',        label: '행정/규제',       level: 2, parentCode: 'GOV', sortOrder: 4 },
    { code: 'GOV_ELECTION',     label: '정치참여/선거',   level: 2, parentCode: 'GOV', sortOrder: 5 },
    { code: 'GOV_PUBLIC_INST',  label: '공공기관 운영',   level: 2, parentCode: 'GOV', sortOrder: 6 },
    // SOC L2
    { code: 'SOC_DISCRIMINATION', label: '차별/혐오',          level: 2, parentCode: 'SOC', sortOrder: 1 },
    { code: 'SOC_GENDER',         label: '여성권리',            level: 2, parentCode: 'SOC', sortOrder: 2 },
    { code: 'SOC_DISABILITY',     label: '장애권리',            level: 2, parentCode: 'SOC', sortOrder: 3 },
    { code: 'SOC_CHILD',          label: '아동/청소년 권리',    level: 2, parentCode: 'SOC', sortOrder: 4 },
    { code: 'SOC_MIGRANT',        label: '이주민/난민',          level: 2, parentCode: 'SOC', sortOrder: 5 },
    { code: 'SOC_LGBTQ',          label: 'LGBTQ+',              level: 2, parentCode: 'SOC', sortOrder: 6 },
    { code: 'SOC_RIGHTS',         label: '기본권/표현의 자유',  level: 2, parentCode: 'SOC', sortOrder: 7 },
    // EDU L2
    { code: 'EDU_DIGITAL',        label: '디지털·AI 교육', level: 2, parentCode: 'EDU', sortOrder: 1 },
    { code: 'EDU_SCHOOL_POLICY',  label: '학교정책',        level: 2, parentCode: 'EDU', sortOrder: 2 },
    { code: 'EDU_EXAM',           label: '입시/평가',        level: 2, parentCode: 'EDU', sortOrder: 3 },
    { code: 'EDU_STUDENT_RIGHTS', label: '학생인권',         level: 2, parentCode: 'EDU', sortOrder: 4 },
    { code: 'EDU_TEACHER',        label: '교사/교육노동',    level: 2, parentCode: 'EDU', sortOrder: 5 },
    { code: 'EDU_FACILITY',       label: '교육환경/시설',    level: 2, parentCode: 'EDU', sortOrder: 6 },
    { code: 'EDU_MEAL',           label: '급식/안전',         level: 2, parentCode: 'EDU', sortOrder: 7 },
    // HEL L2
    { code: 'HEL_PUBLIC_HEALTH',      label: '공공보건',         level: 2, parentCode: 'HEL', sortOrder: 1 },
    { code: 'HEL_MEDICAL',            label: '의료접근성',       level: 2, parentCode: 'HEL', sortOrder: 2 },
    { code: 'HEL_MENTAL',             label: '정신건강',         level: 2, parentCode: 'HEL', sortOrder: 3 },
    { code: 'HEL_CHILD_WELFARE',      label: '아동복지',         level: 2, parentCode: 'HEL', sortOrder: 4 },
    { code: 'HEL_ELDERLY',            label: '노인복지',         level: 2, parentCode: 'HEL', sortOrder: 5 },
    { code: 'HEL_DISABILITY_WELFARE', label: '장애복지',         level: 2, parentCode: 'HEL', sortOrder: 6 },
    { code: 'HEL_SOCIAL_SECURITY',    label: '사회보장/복지제도', level: 2, parentCode: 'HEL', sortOrder: 7 },
    // ENV L2
    { code: 'ENV_CLIMATE',     label: '기후변화',      level: 2, parentCode: 'ENV', sortOrder: 1 },
    { code: 'ENV_POLLUTION',   label: '오염/폐기물',   level: 2, parentCode: 'ENV', sortOrder: 2 },
    { code: 'ENV_DEVELOPMENT', label: '개발사업 반대', level: 2, parentCode: 'ENV', sortOrder: 3 },
    { code: 'ENV_ECOLOGY',     label: '생태/보전',     level: 2, parentCode: 'ENV', sortOrder: 4 },
    { code: 'ENV_ENERGY',      label: '에너지 전환',   level: 2, parentCode: 'ENV', sortOrder: 5 },
    { code: 'ENV_RECYCLING',   label: '재활용/순환경제', level: 2, parentCode: 'ENV', sortOrder: 6 },
    // ANI L2
    { code: 'ANI_ABUSE',       label: '동물학대',        level: 2, parentCode: 'ANI', sortOrder: 1 },
    { code: 'ANI_PET',         label: '반려동물 정책',   level: 2, parentCode: 'ANI', sortOrder: 2 },
    { code: 'ANI_WILD',        label: '야생동물 보호',   level: 2, parentCode: 'ANI', sortOrder: 3 },
    { code: 'ANI_FARM',        label: '축산/실험동물',   level: 2, parentCode: 'ANI', sortOrder: 4 },
    { code: 'ANI_LEGISLATION', label: '동물복지 입법',   level: 2, parentCode: 'ANI', sortOrder: 5 },
    // LAB L2
    { code: 'LAB_RIGHTS',    label: '노동권',         level: 2, parentCode: 'LAB', sortOrder: 1 },
    { code: 'LAB_WAGE',      label: '임금/고용',      level: 2, parentCode: 'LAB', sortOrder: 2 },
    { code: 'LAB_CONSUMER',  label: '소비자보호',     level: 2, parentCode: 'LAB', sortOrder: 3 },
    { code: 'LAB_CORPORATE', label: '기업책임',       level: 2, parentCode: 'LAB', sortOrder: 4 },
    { code: 'LAB_PLATFORM',  label: '플랫폼노동',     level: 2, parentCode: 'LAB', sortOrder: 5 },
    { code: 'LAB_SMALL_BIZ', label: '소상공인/자영업', level: 2, parentCode: 'LAB', sortOrder: 6 },
    // JUS L2
    { code: 'JUS_INVESTIGATION',   label: '수사/재판',      level: 2, parentCode: 'JUS', sortOrder: 1 },
    { code: 'JUS_VICTIM',          label: '피해자 보호',    level: 2, parentCode: 'JUS', sortOrder: 2 },
    { code: 'JUS_CRIMINAL_POLICY', label: '형사정책',       level: 2, parentCode: 'JUS', sortOrder: 3 },
    { code: 'JUS_DISASTER',        label: '재난/위기 대응', level: 2, parentCode: 'JUS', sortOrder: 4 },
    { code: 'JUS_PUBLIC_SAFETY',   label: '공공안전',       level: 2, parentCode: 'JUS', sortOrder: 5 },
    { code: 'JUS_POLICE',          label: '경찰/행정 책임', level: 2, parentCode: 'JUS', sortOrder: 6 },
    // TEC L2
    { code: 'TEC_PRIVACY',       label: '개인정보',        level: 2, parentCode: 'TEC', sortOrder: 1 },
    { code: 'TEC_PLATFORM',      label: '플랫폼 정책',     level: 2, parentCode: 'TEC', sortOrder: 2 },
    { code: 'TEC_AI',            label: 'AI 윤리',          level: 2, parentCode: 'TEC', sortOrder: 3 },
    { code: 'TEC_ACCESSIBILITY', label: '디지털 접근성',   level: 2, parentCode: 'TEC', sortOrder: 4 },
    { code: 'TEC_ONLINE_SAFETY', label: '온라인 안전',     level: 2, parentCode: 'TEC', sortOrder: 5 },
    { code: 'TEC_ALGORITHM',     label: '알고리즘 공정성', level: 2, parentCode: 'TEC', sortOrder: 6 },
    // COM L2
    { code: 'COM_TRANSPORT', label: '교통',          level: 2, parentCode: 'COM', sortOrder: 1 },
    { code: 'COM_HOUSING',   label: '주거',          level: 2, parentCode: 'COM', sortOrder: 2 },
    { code: 'COM_URBAN',     label: '도시계획',      level: 2, parentCode: 'COM', sortOrder: 3 },
    { code: 'COM_CULTURE',   label: '문화/체육',     level: 2, parentCode: 'COM', sortOrder: 4 },
    { code: 'COM_FACILITY',  label: '지역 편의시설', level: 2, parentCode: 'COM', sortOrder: 5 },
    { code: 'COM_SAFETY',    label: '생활안전',      level: 2, parentCode: 'COM', sortOrder: 6 },
    // L3
    { code: 'EDU_SCHOOL_POLICY_MEAL_SAFETY',          label: '급식안전',       level: 3, parentCode: 'EDU_SCHOOL_POLICY',    sortOrder: 1 },
    { code: 'EDU_EXAM_REFORM',                         label: '입시제도 개선',  level: 3, parentCode: 'EDU_EXAM',             sortOrder: 1 },
    { code: 'EDU_MEAL_QUALITY',                        label: '급식 품질',      level: 3, parentCode: 'EDU_MEAL',             sortOrder: 1 },
    { code: 'EDU_MEAL_ALLERGY',                        label: '알레르기 표시',  level: 3, parentCode: 'EDU_MEAL',             sortOrder: 2 },
    { code: 'ANI_PET_STRAY',                           label: '유기동물 보호',  level: 3, parentCode: 'ANI_PET',             sortOrder: 1 },
    { code: 'ANI_PET_BREEDING',                        label: '번식장 규제',    level: 3, parentCode: 'ANI_PET',             sortOrder: 2 },
    { code: 'ENV_POLLUTION_AIR',                       label: '대기오염 대응',  level: 3, parentCode: 'ENV_POLLUTION',       sortOrder: 1 },
    { code: 'ENV_POLLUTION_WATER',                     label: '수질오염 대응',  level: 3, parentCode: 'ENV_POLLUTION',       sortOrder: 2 },
    { code: 'JUS_INVESTIGATION_REINVESTIGATION',       label: '재수사 요구',    level: 3, parentCode: 'JUS_INVESTIGATION',   sortOrder: 1 },
    { code: 'GOV_LEGISLATION_LAW_REVISION',            label: '법률 개정 요구', level: 3, parentCode: 'GOV_LEGISLATION',     sortOrder: 1 },
  ];

  for (const cat of categories) {
    await prisma.petitionCategory.upsert({
      where: { code: cat.code },
      update: { label: cat.label },
      create: cat,
    });
  }
  console.log(`✓ ${categories.length}개 카테고리 시드 완료`);

  // ── Admin user ────────────────────────────────────────────────────────────
  const adminPassword = await bcrypt.hash('admin1234!', 12);
  await prisma.user.upsert({
    where: { email: 'admin@change.kr' },
    update: {},
    create: {
      email: 'admin@change.kr',
      passwordHash: adminPassword,
      displayName: '관리자',
      role: 'admin',
    },
  });
  console.log('✓ 관리자 계정 시드 완료');
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
