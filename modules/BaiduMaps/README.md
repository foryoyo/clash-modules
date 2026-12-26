# 百度地图开屏（自用）

[返回模块目录](../../README.md) · [查看规则](BaiduMaps.sgmodule) · [修改历史](https://github.com/foryoyo/clash-modules/commits/main/modules/BaiduMaps/BaiduMaps.sgmodule)

版本 `2026.12.26`，面向 iPhone 上的 ProjectClash。精简版已做离线规则匹配和 JSON 改写测试，开屏效果待真机确认。

## 导入地址

```text
https://raw.githubusercontent.com/foryoyo/clash-modules/main/modules/BaiduMaps/BaiduMaps.sgmodule
```

## 迁移与回退

1. 如果使用根目录旧链接，先停用旧的「百度地图开屏（自用）」。如果仍在用最早的三个模块，停用「百度地图精简」「百度地图开屏补充测试」「百度地图遗漏规则测试」。
2. 在 Clash 的「模块 → 添加模块 → 链接」中粘贴上方新地址。确认来源包含 `/modules/BaiduMaps/`，只启用一个版本。若同名模块无法添加，先备份旧文件再移除旧条目。
3. 确认「HTTPS 解密」已打开且证书已就绪，检查正文改写有无被跳过。遇到嗅探提醒时核对当前配置的「域名嗅探」和「嗅探 DNS 映射流量」。
4. 分时段检查开屏、搜索、路线规划和导航。确认正常后移除旧链接。若有异常，停用新模块并恢复原组合，也可用[迁移前的固定版本](https://raw.githubusercontent.com/foryoyo/clash-modules/7a8345531b442615355229ca956ed33b8cc797c2/BaiduMaps.sgmodule)回退。固定版本不会自动获得后续修改。

## 规则范围

| 解密主机 | 匹配路径 | 处理 |
| --- | --- | --- |
| `afdconf.baidu.com` | `/afd/platform` | 本机返回 HTTP 200 和空 JSON 对象 |
| `ecom.map.baidu.com` | `/ad-ops/afd/entry`、`/ad-ops/afd/material_async` | 本机返回 HTTP 200 和空 JSON 对象 |
| `newclient.map.baidu.com` | `/client/crossmarketing/` | 拒绝营销请求 |
| `newclient.map.baidu.com` | `/client/phpui2`，查询参数含完整的 `qt=ads` | 用内置 jq 清空 `ads.content` 数组，保留其他字段 |
| `adx-strategy-api-cn.statisticslinks.com` | `/sdk/pl_strategy`、`/sdk/app_strategy` | 拒绝广告策略请求 |

解密范围覆盖这四个主机的其他 HTTPS 请求，可能涉及位置等敏感信息。模块没有远程脚本或定时任务。配套订阅负责精确拦截 `sofire.baidu.com` 等主机，单独导入本模块不会添加这些订阅规则。停用模块也不会撤销订阅拦截。

接口参考 [yisaings 百度地图精简](https://github.com/yisaings/surge/tree/6bf706262340862f5f932b78d9cb363b14f847a9/baidumap)，按自用场景重新编写。
