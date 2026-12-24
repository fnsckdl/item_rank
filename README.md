# 이거 이미 있나? (idea-gap)

창업 아이템을 입력하면 이미 있는 서비스, 비슷하지만 다른 서비스, 진입 빈틈을 GenRank.com 데이터로 보여주는 앱.

## 실행

1. `.env.example`을 `.env.local`로 복사하고 `GENRANK_API_KEY`를 채운다.
2. `npm install`
3. `npm run check:api`로 키를 확인한다. (API 1회 사용)
4. `npm run dev` 후 http://localhost:3000

테스트는 `npm test`로 실행한다.

## API 호출

새 아이템 하나에 보통 5~7회, 이미 조회한 분야의 아이템은 2~3회 호출한다. 응답은 24시간 저장한다.

- 공통: 전체 분야 목록 1회 (모든 아이템이 함께 씀)
- 아이템마다: 브랜드 검색 1회, 분야 검색 1회 (결과가 비었을 때만 1~2회 추가)
- 분야마다: 순위, 질문, 인용 출처, 답변 각 1회 (답변은 질문 수만큼 하루 한도에서 차감)

API 문서: [docs/genrank-api-v2.md](docs/genrank-api-v2.md)

Source: GenRank.com
