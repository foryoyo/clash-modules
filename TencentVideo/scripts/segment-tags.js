// 仅供短时对照。只输出媒体类型和两个数字标签，不输出原始地址、请求头或正文。
try {
  const path = $request.url.split(/[?#]/, 1)[0].replace(/^http:\/\/[^/]+/i, "");
  const kind = path.match(/\.(ts|m4s|mp4|m3u8|flv|m4v)$/i);
  const svp = path.match(/(?:^|[/_.-])svp_(\d{1,9})(?=$|[/_.-])/i);
  const gzc = path.match(/(?:^|[/_.-])gzc_(\d{1,9})(?=$|[/_.-])/i);
  console.log("[TV-SEG] type=" + (kind ? kind[1].toLowerCase() : "other") +
              " svp=" + (svp ? svp[1] : "-") + " gzc=" + (gzc ? gzc[1] : "-"));
} finally {
  $done({});
}
