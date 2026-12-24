# 이거 이미 있나? (idea-gap)

창업 아이템을 입력하면 이미 있는 서비스, 비슷하지만 다른 서비스, 진입 빈틈을 GenRank.com 데이터로 보여주는 앱.

## 실행

1. `.env.example`을 `.env.local`로 복사하고 `GENRANK_API_KEY`를 채운다.
2. `npm install`
3. `npm run check:api`로 키를 확인한다. (API 1회 사용)
4. `npm run dev` 후 http://localhost:3000

테스트는 `npm test`로 실행한다.

API 문서: [docs/genrank-api-v2.md](docs/genrank-api-v2.md)

Source: GenRank.com
