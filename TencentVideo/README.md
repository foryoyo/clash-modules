# 腾讯视频开屏

[返回目录](../README.md) · [模块文件](TencentVideo.sgmodule) · [更新记录](https://github.com/foryoyo/clash-modules/commits/main/TencentVideo/TencentVideo.sgmodule)

foryoyo 自用，适用于 iPhone 的 ProjectClash。2026.12.26 测试版，只做过离线验证。目标是减少广告请求失败后的重试，并尝试阻止开屏视频素材预取。不会删除已下载的素材，也没有针对正片贴片或会员权益的规则。

## 导入地址

```text
https://raw.githubusercontent.com/foryoyo/clash-modules/main/TencentVideo/TencentVideo.sgmodule
```

## 两条规则各做什么

| 范围 | 行为 | 验证方法 |
| --- | --- | --- |
| `xs.gdt.qq.com` 的 HTTPS 请求 | 在本机返回 200 和 `{}`。自用订阅已拒绝该主机，尝试避免模块向上游转发后被订阅拒绝。 | 查看模块的 `mock` 记录，对比同样启动次数下的 `upstream` 失败数和请求总数。失败消失时仍需检查请求总数是否下降。 |
| 明文 HTTP 的腾讯视频候选分片 | 限定两个媒体主机，或 IPv4 URL 路径中含相同媒体主机的情况。路径必须同时包含 `/svp_1050/` 和 `gzc_1000173` 并以 `.ts` 结尾。 | 检查本模块的 `reject` 记录，对照正片能否正常起播和拖动。仅在查询参数中出现标识时放行。 |

分片特征来自 [May-3 的社区记录](https://github.com/May-3/adblock-rules/blob/85e5e9a991eee2a2f7de6e27e88f3a028098bdee/README.md)。现有连接日志只确认访问过 `defaultts.tc.qq.com:80` 和直连 IP，无法确认实际分片路径。离线用合成样例核对了双标识和边界，`svp_50112`、`gzc_1000102` 这组正片样例会放行。

## 使用与回退

1. 先刷新订阅并保留原始对照。若使用包含同一主机解密规则的其他模块（如 [yisaings 的 QQ 音乐模块](https://github.com/yisaings/surge/blob/main/qqmusic/qqmusic.sgmodule)），测试时先单独停用重叠模块。不要关闭整组广告拦截。
2. 从链接添加此模块，检查「已跳过」。仅在接受解密这个共享广告主机时启用，证书只使用本机生成且已信任的 Clash 证书。确认没有其他模块先处理同一请求。
3. 分时段冷启动，记录有无开屏和缓存提示。对照播放、拖动进度条及 QQ 音乐等其他应用。开启后立即出现的旧素材无法单独证明规则失效。
4. 出现播放异常、登录问题、更多重试或额外耗电时，关闭本模块并恢复之前的模块状态。订阅内原有域名规则不受影响。

## 影响范围

- 模块对所有配置生效。仅解密 `xs.gdt.qq.com`，这个主机的**所有 HTTPS 路径**都会收到空对象，其他 App 使用它也会受影响。
- [HTTP 引擎](https://github.com/ProjectClash/Clash-Client/blob/58383bddf4ee3ff72976a70274bb4f575afe2423/apple/ClashClient/Sources/ConfigStore/ModuleInjection.swift#L465-L490)还会检查 `defaultts.tc.qq.com`、`omts.tc.qq.com` 和纯 IPv4 直连的 TCP 80 流量，可能增加处理开销。未匹配的路径不改写。若不需要直连 IP 检测，可在自用副本的 `force-http-engine-hosts` 中去掉 `<ipv4-address>:80`。
- 不解密媒体主机，不整域拒绝 `vv.video.qq.com`、`rdelivery.qq.com` 或视频 CDN。未覆盖 HTTPS、QUIC 及其他标识的分片。没有远程脚本和定时任务。
