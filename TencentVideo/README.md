# 腾讯视频广告测试记录

[返回目录](../README.md) · [主模块](TencentVideo.sgmodule) · [修改历史](https://github.com/foryoyo/clash-modules/commits/main/TencentVideo/TencentVideo.sgmodule)

foryoyo 自用 · ProjectClash · 2026.12.26。r3 仅供短时对照。此前版本未消除开屏，新版尚未验证画面效果。

## r3 美团开屏对照

```text
https://raw.githubusercontent.com/foryoyo/clash-modules/main/TencentVideo/TencentVideo.sgmodule
```

美团开屏出现时，`impdsp.meituan.com` 曾在启动首秒直连。[AdGuard 中文过滤器](https://github.com/AdguardTeam/AdguardFilters/blob/master/ChineseFilter/sections/adservers.txt)收录了此域名。[其他 App 的社区测试](https://linux.do/t/topic/2216200)将它归在曝光和点击链路。它可能只负责上报，现有日志无法确认素材来源。

主模块只拒绝这个完整域名，规则会作用于所有 App。不需要 HTTPS 解密、脚本或 HTTP 分片检查。保留原订阅，不改变其他 App 的解密设置。

1. 在 Clash 停用「腾讯视频配置对照」和「腾讯视频分片诊断」。更新并启用「腾讯视频开屏」，核对描述中的 `r3` 和 1 条规则。首次使用时从「模块 → 添加模块」导入上方链接。
2. 保持网络不变，从多任务划掉腾讯视频，再点原图标。只观察开屏，先不点正片。记录是否出现美团广告、其他广告及目标域名是否命中 `REJECT`。
3. 命中后仍显示美团广告，说明此规则单独无法阻止本次展示。换了品牌、没有命中或仅一次未展示，都不足以确认有效。测试完停用主模块即可撤销。若出现其他 App 异常，立即停用。

## 验证范围

按原图标冷启动测试。外部链接启动曾跳过开屏，应用内广告仍然存在，这种启动方式不计入模块效果。开屏、首页和播放页分开记录。每次改动还要核对正片起播、拖动进度和切换剧集是否正常。

## 已结束的共享域名对照

两轮启动均有开屏，仅第二轮手动播放正片。分片诊断分别记录 6 条和 12 条，全部使用 `svp_50112` 和 `gzc_1000102`。现有证据无法区分首页预取、开屏和播放请求，保留这组标识。停止测试时可以停用主模块和分片诊断，减少 HTTP 处理。

[独立测试模块](RDeliveryCheck.sgmodule)拒绝 `rdelivery.qq.com`。此前六轮启动在相同时间窗口内各直连 7–8 次，对照时一次启动有 28 次连接全部命中拒绝，开屏仍出现。没有证据支持把该主机加入常驻规则，且已有[其他 App 受影响的反馈](https://github.com/217heidai/adblockfilters/issues/175)。连接次数不能直接换算为耗电量。

## 历史版本

[r2 分片规则](https://github.com/foryoyo/clash-modules/blob/330bf2b70782ad1535d8fa383c23b813039ae990/TencentVideo/TencentVideo.sgmodule)在本机未能消除开屏。r3 已移除下列旧版 HTTP 处理，避免常驻检查无关连接。

- 初版整站返回空对象，仍能看到开屏，且大多数命中是上报路径。第二版取消了这项改写，`xs.gdt.qq.com` 由已有订阅规则处理。单独安装本模块不包含该域名的拒绝规则。
- 明文 HTTP 引擎检查 `defaultts.tc.qq.com`、`omts.tc.qq.com` 及纯 IPv4、IPv6 直连的 TCP 80 流量，可能增加首包处理开销。只有请求路径同时出现完整的 `svp_1050` 和 `gzc_1000173` 标识，且扩展名为 `.ts`、`.m4s` 或 `.mp4` 时才拒绝。标识顺序不限，直连 IP 路径可以省略域名。查询串不参与判断。
- 双标识来自 [May-3 社区记录](https://github.com/May-3/adblock-rules/blob/85e5e9a991eee2a2f7de6e27e88f3a028098bdee/README.md)。该记录描述了 TS 分片，其他格式为测试范围。本机日志暂未证实这对标识。正片样例 `svp_50112`、`gzc_1000102` 放行。不拦截整个视频 CDN、共享配置域名、HTTPS 或 QUIC。

## r2 分片诊断存档（r3 无需启用）

[分片诊断模块](SegmentCheck.sgmodule) · [脚本源码](scripts/segment-tags.js)

```text
https://raw.githubusercontent.com/foryoyo/clash-modules/main/TencentVideo/SegmentCheck.sgmodule
```

仅在排查时启用。可与 r2 主模块同时使用，已被主模块拒绝的请求在日志中查看 `reject`。诊断模块只观察符合条件的 HTTP 请求，不需要解密、请求正文或响应正文。固定版本脚本在设备上输出 `[TV-SEG]`、媒体类型及两项数字标识，随后原样放行。脚本不发送日志、不保存数据。Clash 自身的日志仍可能包含地址、路径和参数，请勿公开原始日志。

1. 记下其他模块开关，暂时停用也处理腾讯广告主机或视频路径的模块。保留原订阅的广告拦截。检查诊断脚本已下载且未被跳过。
2. 开启日志，清空日志列表。彻底退出腾讯视频再打开，记下开屏出现时间，先留在首页约 15 秒。之后手动点一部正片，播放约 10 秒并拖动一次进度条。两段操作分开记录。
3. 停用诊断模块。在日志中比较两段时间的 `[TV-SEG]` 和主模块 `reject`。仅一次出现的标识不能证明属于广告。如果没有记录，检查两模块的加载状态，考虑本地缓存或其他传输方式。
4. 模块跨配置生效，纯 IP 检查可能涉及其他 App。播放异常或耗电增加时，停用这两个模块并恢复之前的开关。修改诊断脚本时，先提交脚本，再把 `SegmentCheck.sgmodule` 的脚本地址更新到新提交。
