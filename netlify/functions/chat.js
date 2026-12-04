// netlify/functions/chat.js (Netlify)
// 2026-12 サービス終了のため停止中。AIへの通信は行わない。
// 再開するときは、GitHubの履歴からこのファイルの前の版を復元する。
exports.handler = async () => ({
  statusCode: 410,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ error: "このサービスは終了しました。" }),
});
