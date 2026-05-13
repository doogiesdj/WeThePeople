export interface RegionOption {
  value: string;
  label: string;
}

export const DOMESTIC_REGIONS: RegionOption[] = [
  { value: 'SEOUL', label: '서울특별시' },
  { value: 'BUSAN', label: '부산광역시' },
  { value: 'DAEGU', label: '대구광역시' },
  { value: 'INCHEON', label: '인천광역시' },
  { value: 'GWANGJU', label: '광주광역시' },
  { value: 'DAEJEON', label: '대전광역시' },
  { value: 'ULSAN', label: '울산광역시' },
  { value: 'SEJONG', label: '세종특별자치시' },
  { value: 'GYEONGGI', label: '경기도' },
  { value: 'GANGWON', label: '강원특별자치도' },
  { value: 'CHUNGBUK', label: '충청북도' },
  { value: 'CHUNGNAM', label: '충청남도' },
  { value: 'JEONBUK', label: '전북특별자치도' },
  { value: 'JEONNAM', label: '전라남도' },
  { value: 'GYEONGBUK', label: '경상북도' },
  { value: 'GYEONGNAM', label: '경상남도' },
  { value: 'JEJU', label: '제주특별자치도' },
];

export const OVERSEAS_REGIONS: RegionOption[] = [
  { value: 'NORTH_AMERICA', label: '북아메리카' },
  { value: 'SOUTH_AMERICA', label: '남아메리카' },
  { value: 'FAR_EAST_ASIA', label: '극동아시아' },
  { value: 'SOUTHEAST_ASIA', label: '동남아시아' },
  { value: 'SOUTHWEST_ASIA', label: '서남아시아' },
  { value: 'CENTRAL_ASIA', label: '중앙아시아' },
  { value: 'MIDDLE_EAST', label: '중동' },
  { value: 'NORTH_EUROPE', label: '북유럽' },
  { value: 'WEST_EUROPE', label: '서유럽' },
  { value: 'EAST_EUROPE', label: '동유럽' },
  { value: 'EURASIA', label: '유라시아' },
  { value: 'AFRICA', label: '아프리카' },
  { value: 'OCEANIA', label: '오세아니아' },
];

/** 국내·해외 구분 없이 코드→레이블 빠른 조회용 */
export const REGION_LABEL_MAP: Record<string, string> = Object.fromEntries(
  [...DOMESTIC_REGIONS, ...OVERSEAS_REGIONS].map((r) => [r.value, r.label]),
);
