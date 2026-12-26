# Clash 去广告模块

foryoyo 自用，按 App 独立维护。每个模块都可以单独导入、更新和停用。只添加需要的模块。

## 模块目录

| App | 功能与说明 | Clash 导入地址 | HTTPS 解密 | 验证状态 |
| --- | --- | --- | --- | --- |
| 百度地图 | [开屏广告](BaiduMaps/) | [复制模块链接](https://raw.githubusercontent.com/foryoyo/clash-modules/main/BaiduMaps/BaiduMaps.sgmodule) | 4 个主机 | 离线验证通过，精简版待真机确认 |
| 腾讯视频 | [开屏广告与请求重试](TencentVideo/) | [复制模块链接](https://raw.githubusercontent.com/foryoyo/clash-modules/main/TencentVideo/TencentVideo.sgmodule) | 1 个共享广告主机 | 测试版，已验证匹配样例，待真机确认 |

**旧版迁移**　百度地图现在直接位于仓库根目录下的 App 文件夹中。使用任一旧链接的设备需要[重新导入一次](BaiduMaps/#迁移与回退)。

## 导入与更新

1. 长按表中的「复制模块链接」并复制链接。在 Clash 的「模块 → 添加模块 → 链接」中粘贴。
2. 查看对应 App 的说明，核对解密主机和依赖。需要 HTTPS 解密时，只信任本机生成的证书。模块会跨配置生效。
3. 启用后检查模块详情中的「已跳过」。从链接添加的模块可以在 Clash 中更新，不用重复导入。

## 维护

每个 App 的规则、使用说明和必要资源都放在 `<AppID>/` 下。更新现有模块时进入对应目录编辑。新增 App 时按[维护指南](MAINTAINING.md)建目录并补一行索引。模块版本和验证状态分别记录。

[Clash 模块说明](https://clash.md/zh/guide/modules) · [Surge 兼容范围](https://clash.md/zh/guide/compatibility/surge)
