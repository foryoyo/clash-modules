# 腾讯视频开屏

[返回目录](../README.md) · [主模块](TencentVideo.sgmodule) · [修改历史](https://github.com/foryoyo/clash-modules/commits/main/TencentVideo/TencentVideo.sgmodule)

foryoyo 自用 · ProjectClash · 2026.12.26。当前测试未消除开屏广告，建议停用「腾讯视频配置对照」「腾讯视频分片诊断」「腾讯视频开屏」。保留自用订阅和其他 App 所需的模块。以下文件保留用于复查。

## 外部启动测试

此测试不依赖代理或解密。先彻底退出腾讯视频，在 iPhone 的「快捷指令」中添加「URL」操作，填入 `tenvideo://`，再添加「打开 URL」并运行。也可以用相机扫描下方二维码尝试打开。该二维码只包含 `tenvideo://`，不含外部网站或安装配置。

![腾讯视频外部启动测试码](tenvideo.png)

若扫码没有提示，请用快捷指令测试。分时段比较原图标和快捷指令冷启动。只有原图标出现广告而快捷指令多次进入首页时，才考虑将快捷指令添加到主屏幕。若两个入口都出现广告，则该方法对当前版本无效。该测试不能清除本机素材，也不能改变从其他入口打开时的行为。

参考 [Apple 关于快捷指令 URL 方案的说明](https://support.apple.com/zh-cn/guide/shortcuts/apd68802640c/9.0/ios/26) 和[社区记录的腾讯视频入口](https://linux.do/t/topic/235208)。当前 App 版本的效果尚未验证。

## 已结束的共享域名对照

两轮启动均有开屏，仅第二轮手动播放正片。分片诊断分别记录 6 条和 12 条，全部使用 `svp_50112` 和 `gzc_1000102`。现有证据无法区分首页预取、开屏和播放请求，保留这组标识。停止测试时可以停用主模块和分片诊断，减少 HTTP 处理。

[独立测试模块](RDeliveryCheck.sgmodule)拒绝 `rdelivery.qq.com`。此前六轮启动在相同时间窗口内各直连 7–8 次，对照时一次启动有 28 次连接全部命中拒绝，开屏仍出现。没有证据支持把该主机加入常驻规则，且已有[其他 App 受影响的反馈](https://github.com/217heidai/adblockfilters/issues/175)。连接次数不能直接换算为耗电量。

## 主模块

```text
https://raw.githubusercontent.com/foryoyo/clash-modules/main/TencentVideo/TencentVideo.sgmodule
```

已用这个地址导入时，直接在 Clash 更新并核对描述里的 `r2`。首次使用时从「模块 → 添加模块 → 链接」导入。打开详情检查「已跳过」。本模块不要求 HTTPS 解密，不用为它操作证书，也不要关闭其他模块需要的全局解密。

- 初版整站返回空对象，仍能看到开屏，且大多数命中是上报路径。第二版取消了这项改写，`xs.gdt.qq.com` 由已有订阅规则处理。单独安装本模块不包含该域名的拒绝规则。
- 明文 HTTP 引擎检查 `defaultts.tc.qq.com`、`omts.tc.qq.com` 及纯 IPv4、IPv6 直连的 TCP 80 流量，可能增加首包处理开销。只有请求路径同时出现完整的 `svp_1050` 和 `gzc_1000173` 标识，且扩展名为 `.ts`、`.m4s` 或 `.mp4` 时才拒绝。标识顺序不限，直连 IP 路径可以省略域名。查询串不参与判断。
- 双标识来自 [May-3 社区记录](https://github.com/May-3/adblock-rules/blob/85e5e9a991eee2a2f7de6e27e88f3a028098bdee/README.md)。该记录描述了 TS 分片，其他格式为测试范围。本机日志暂未证实这对标识。正片样例 `svp_50112`、`gzc_1000102` 放行。不拦截整个视频 CDN、共享配置域名、HTTPS 或 QUIC。

## 临时诊断

[分片诊断模块](SegmentCheck.sgmodule) · [脚本源码](scripts/segment-tags.js)

```text
https://raw.githubusercontent.com/foryoyo/clash-modules/main/TencentVideo/SegmentCheck.sgmodule
```

仅在排查时启用。可与 r2 主模块同时使用，已被主模块拒绝的请求在日志中查看 `reject`。诊断模块只观察符合条件的 HTTP 请求，不需要解密、请求正文或响应正文。固定版本脚本在设备上输出 `[TV-SEG]`、媒体类型及两项数字标识，随后原样放行。脚本不发送日志、不保存数据。Clash 自身的日志仍可能包含地址、路径和参数，请勿公开原始日志。

1. 记下其他模块开关，暂时停用也处理腾讯广告主机或视频路径的模块。保留原订阅的广告拦截。检查诊断脚本已下载且未被跳过。
2. 开启日志，清空日志列表。彻底退出腾讯视频再打开，记下开屏出现时间，先留在首页约 15 秒。之后手动点一部正片，播放约 10 秒并拖动一次进度条。两段操作分开记录。
3. 停用诊断模块。在日志中比较两段时间的 `[TV-SEG]` 和主模块 `reject`。仅一次出现的标识不能证明属于广告。如果没有记录，检查两模块的加载状态，考虑本地缓存或其他传输方式。
4. 模块跨配置生效，纯 IP 检查可能涉及其他 App。播放异常或耗电增加时，停用这两个模块并恢复之前的开关。修改诊断脚本时，先提交脚本，再把 `SegmentCheck.sgmodule` 的脚本地址更新到新提交。
